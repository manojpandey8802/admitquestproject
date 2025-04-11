"use client";

import { useUser } from "@/context/UserContext";

export default function ProfileClient() {
  interface UserProfile {
    data?: {
      name?: string;
      email?: string;
    };
  }

  const { user, loading } = useUser() as { user: UserProfile; loading: boolean };
  
  console.log("usedata", user)
  if (loading) return <p>Loading...</p>;
  if (!user) return <p>User not found</p>;

  return (
    <div>
      <h1>Welcome, {user.data?.name || "Guest"}</h1>

    </div>
  );
}
