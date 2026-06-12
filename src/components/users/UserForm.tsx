// components/users/UserForm.tsx
"use client";

import { useActionState } from "react";
import { createUserAction } from "@/app/users/create/action";
import type { FormState } from "@/types/user";
import styles from "./UserForm.module.css";

const INITIAL_STATE: FormState = {
  success: false,
  fieldErrors: {},
  globalError: null,
};

const TEXT_FIELDS = [
  { name: "firstName", label: "Prénom", type: "text" },
  { name: "lastName", label: "Nom", type: "text" },
  { name: "email", label: "Email", type: "email" },
] as const;

export default function UserForm() {
  const [state, formAction, pending] = useActionState(createUserAction, INITIAL_STATE);

  return (
    <form action={formAction} className={styles.form}>
      {state.globalError && (
        <p role="alert" className={styles.error}>
          {state.globalError}
        </p>
      )}

      {TEXT_FIELDS.map(({ name, label, type }) => (
        <div key={name} className={styles.field}>
          <label htmlFor={name} className={styles.label}>
            {label}
          </label>
          <input
            id={name}
            name={name}
            type={type}
            required
            disabled={pending}
            className={styles.input}
          />
          {state.fieldErrors[name] && (
            <small role="alert" className={styles.fieldError}>
              {state.fieldErrors[name]}
            </small>
          )}
        </div>
      ))}

      <div className={styles.field}>
        <label htmlFor="photo" className={styles.label}>
          Photo
        </label>
        <input
          id="photo"
          name="photo"
          type="file"
          accept="image/*"
          disabled={pending}
          className={styles.fileInput}
        />
        {state.fieldErrors["photo"] && (
          <small role="alert" className={styles.fieldError}>
            {state.fieldErrors["photo"]}
          </small>
        )}
      </div>

      <button type="submit" disabled={pending} className={styles.submit}>
        {pending ? "Envoi…" : "Créer"}
      </button>
    </form>
  );
}