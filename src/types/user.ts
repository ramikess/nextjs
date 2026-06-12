export interface User {
  "@id": string;
  "@type": string;
  firstName: string;
  lastName: string;
  email: string;
  photoUrl: string;
}

export interface HydraCollection<T> {
  "@context": string;
  "@id": string;
  "@type": string;
  totalItems: number;
  member: T[];
}

export type FormState = {
  success: boolean;
  fieldErrors: Record<string, string>;
  globalError: string | null;
};