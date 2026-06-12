import { HydraCollection, User } from "@/types/user";

const API_URL = process.env.NEXT_PUBLIC_API_URL;
type ApiViolation = {
  propertyPath: string;
  message: string;
};
 
type CreateUserPayload = {
  email: string;
  firstName: string;
  lastName: string;
  plainPassword: string;
};
 
type CreateUserResult =
  | { ok: true }
  | { ok: false; fieldErrors: Record<string, string>; globalError: string | null };


export async function getUsers(): Promise<HydraCollection<User>> {
  const res = await fetch(`${API_URL}/api/users`, {
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    throw new Error("Erreur lors de la récupération des utilisateurs");
  }

  return res.json();
}

export async function createUser(formData: FormData): Promise<CreateUserResult> {
  // multipart/form-data : ne PAS mettre Content-Type manuellement,
  // fetch génère le boundary automatiquement
  const res = await fetch(`${API_URL}/api/users`, {
    method: "POST",
    headers: {
      Accept: "application/ld+json",
    },
    body: formData,
  });
 
  if (res.status === 201) {
    return { ok: true };
  }
 
  if (res.status === 422) {
    const body = await res.json();
    const fieldErrors: Record<string, string> = {};
 
    (body.violations ?? []).forEach((v: ApiViolation) => {
      fieldErrors[v.propertyPath] = v.message;
    });
 
    return { ok: false, fieldErrors, globalError: null };
  }
 
  const body = await res.json().catch(() => null);
  return {
    ok: false,
    fieldErrors: {},
    globalError: body?.["hydra:description"] ?? body?.detail ?? `Erreur ${res.status}`,
  };
}