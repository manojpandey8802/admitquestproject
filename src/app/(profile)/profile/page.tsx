"use client";

import { useUser } from "@/context/UserContext";

export default function ProfilePage() {
  const { user, loading } = useUser();

  if (loading) {
    return <p>Loading profile...</p>;
  }

  if (!user) {
    return <p>No profile data available. Please log in.</p>;
  }

  return (
    <div>
      <h1>User Profile</h1>
      <p><strong>Name:</strong> {user.name || "N/A"}</p>
    </div>
  );
}
