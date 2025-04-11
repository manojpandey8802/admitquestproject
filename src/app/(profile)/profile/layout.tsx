"use client";

import { SessionProvider } from "next-auth/react";
import { UserProvider } from "@/context/UserContext";

export default function ProfileLayout({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <UserProvider>{children}</UserProvider>
    </SessionProvider>
  );
}
