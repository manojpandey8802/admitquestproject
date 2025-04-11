'use client';

import React from "react";
import { signOut, useSession } from "next-auth/react";

const LogoutButton = () => {
  const { status } = useSession();

  if (status !== "authenticated") return null;

  const handleLogout = async () => {
    localStorage.removeItem("user_mobile");
    await signOut({ redirect: false });
    window.location.reload(); // optional if session doesn't reset immediately
  };

return (
    <button onClick={handleLogout} style={{ padding: "10px 20px", cursor: "pointer" }}>
      Logout
    </button>
  );
};

export default LogoutButton;
