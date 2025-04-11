// app/profile/layout.tsx
"use client";

import { UserProvider } from "@/context/UserContext";

export default function ProfileLayout({ children }: { children: React.ReactNode }) {
  return <UserProvider>{children}</UserProvider>;
}
