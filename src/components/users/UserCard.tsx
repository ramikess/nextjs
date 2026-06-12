import { User } from "@/types/user";

interface UserCardProps {
  user: User;
}

export default function UserCard({ user }: UserCardProps) {
  const photoUrl = user.photoUrl;

  return (
    <div style={{ border: "1px solid #ddd", borderRadius: 8, padding: 16, display: "flex", gap: 12, alignItems: "center" }}>
      <img
        src={photoUrl}
        alt={`${user.firstName} ${user.lastName}`}
        width={64}
        height={64}
        style={{ borderRadius: "50%", objectFit: "cover" }}
      />
      <div>
        <p style={{ fontWeight: "bold", margin: 0 }}>{user.firstName} {user.lastName}</p>
        <p style={{ color: "#666", margin: 0 }}>{user.email}</p>
      </div>
    </div>
  );
}