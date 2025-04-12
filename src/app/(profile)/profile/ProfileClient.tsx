"use client";

import { useUser } from "@/context/UserContext"; // Import the useUser hook

export default function ProfileClient() {
  const { user, loading } = useUser(); // Get user and loading state from UserContext

  if (loading) {
    return <p>Loading profile...</p>; // Show a loading state while fetching user data
  }

  if (!user) {
    return <p>No profile data available. Please log in.</p>; // Handle case where user data is not available
  }

  return (
    <div>
      <h1>User Profile</h1>
      <div>
        <p>Name: {user.name || "N/A"}</p> {/* Display user's name */}
        <p>Email: {user.email || "N/A"}</p> {/* Display user's email */}
        <p>Mobile: {user.mobile || "N/A"}</p> {/* Display user's mobile */}
        {/* Render other profile details if available */}
      </div>
    </div>
  );
}
