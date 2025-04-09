"use client";

import React from "react";
import { signOut } from "next-auth/react";

export default function LogoutButton() {
  const handleLogout = async () => {
    // Clear localStorage if needed
    localStorage.removeItem("user_mobile");
    await signOut({ callbackUrl: process.env.NEXT_PUBLIC_APP_BASE_URL || "/" }); // Use environment variable or fallback to "/login"
  };

  return (
    <button onClick={handleLogout} style={{ padding: "10px 20px", cursor: "pointer" }}>
      Logout
    </button>
  );
}
