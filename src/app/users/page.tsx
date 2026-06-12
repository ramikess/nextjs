import { getUsers } from "@/services/userService";
import UserList from "@/components/users/UserList";

export default async function UsersPage() {
  const data = await getUsers();

  return (
    <main style={{ maxWidth: 600, margin: "0 auto", padding: "2rem" }}>
      <h1>Utilisateurs ({data.totalItems})</h1>
      <UserList users={data.member} />
    </main>
  );
}
