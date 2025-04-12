"use client";

import { useUser } from "@/context/UserContext";

const ProfilePage = () => {
  const { user, loading } = useUser();

  if (loading) return <p>Loading profile...</p>;
  if (!user) return <p>No profile data available.</p>;

  return (
    <div>
      <h1>User Profile</h1>
      <p><strong>Name:</strong> {user?.data?.name}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Mobile:</strong> {user.mobile}</p>
    </div>
  );
};

export default ProfilePage;
