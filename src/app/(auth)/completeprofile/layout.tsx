// app/complete-profile/layout.tsx
"use client";
import { UserProvider } from "@/context/UserContext";

export default function CompleteProfileLayout({ children }: { children: React.ReactNode }) {
  return <UserProvider>{children}</UserProvider>;
}

