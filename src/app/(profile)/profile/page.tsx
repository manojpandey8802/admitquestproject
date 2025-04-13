"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/UserContext";

export default function ProfilePage() {
  const { user, loading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (loading) return; // Wait for loading to complete

    console.log("Full User Object:", user); // Debugging log

    if (!user) {
      console.warn("User data is null. Redirecting to login...");
      router.push("/login");
      return;
    }

    const { mobile, name, email, course_id } = user;


    // Check if mobile is missing
    if (!mobile) {
      console.warn("Mobile number is missing. Redirecting to login...");
      router.push("/login");
      return;
    }

    // Check if profile is incomplete
    if (!name || !email || !course_id) {
      console.warn("Incomplete profile. Redirecting to complete profile...");
      router.push("/completeprofile");
      return;
    }

    // If profile is complete, do nothing and stay on the profile page
  }, [user, loading, router]);

  if (loading) {
    return <p>Loading profile...</p>;
  }

  if (!user) {
    return <p>No profile data available. Redirecting...</p>;
  }

  return (
    <div>
      <h1>User Profile</h1>
      <p><strong>Name:</strong> {user.name || "N/A"}</p>
      <p><strong>Email:</strong> {user.email || "N/A"}</p>
      <p><strong>Mobile:</strong> {user.mobile || "N/A"}</p>
    </div>
  );
}
