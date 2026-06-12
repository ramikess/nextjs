// app/users/create/action.ts
"use server";

import { revalidateTag } from "next/cache";
import { redirect } from "next/navigation";
import { createUser } from "@/services/userService";
import type { FormState } from "@/types/user";
import { revalidatePath } from "next/cache";

export async function createUserAction(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  // On passe le FormData tel quel — il contient déjà les champs + le fichier
  const result = await createUser(formData);

  if (!result.ok) {
    return {
      success: false,
      fieldErrors: result.fieldErrors,
      globalError: result.globalError,
    };
  }

  revalidatePath("/users");
  redirect("/users");
}