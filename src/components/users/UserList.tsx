import { User } from "@/types/user";
import UserCard from "./UserCard";

interface UserListProps {
  users: User[];
}

export default function UserList({ users }: UserListProps) {
  if (users.length === 0) {
    return <p>Aucun utilisateur trouvé.</p>;
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {users.map((user) => (
        <UserCard key={user["@id"]} user={user} />
      ))}
    </div>
  );
}