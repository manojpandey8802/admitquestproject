"use client";

import { useUser } from "@/context/UserContext";

export default function ProfileClient() {
  const { user, loading } = useUser();


  console.log("usedata", user)
  if (loading) return <p>Loading...</p>;
  if (!user) return <p>User not found</p>;

  return (
    <div>
      <h1>Welcome, {user.data.name}</h1>
      <p>Email: {user.email}</p>
    </div>
  );
}
