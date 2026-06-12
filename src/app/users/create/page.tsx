// app/users/create/page.tsx

import UserForm from "@/components/users/UserForm";
import Link from "next/link";

export default function CreateUserPage() {
  return (
    <main style={{ maxWidth: 420, margin: "0 auto", padding: "2rem" }}>
      <Link href="/users">&larr; Retour à la liste</Link>
      <h1>Créer un utilisateur</h1>
      <UserForm />
    </main>
  );
}