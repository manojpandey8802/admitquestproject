'use client';

import { SessionProvider, useSession, signOut } from "next-auth/react";
import { ReactNode, useEffect } from "react";

interface AuthProviderProps {
  children: ReactNode;
}

function SessionGuard() {
  const { data: session, status } = useSession();

  useEffect(() => {
    if (
      status === "authenticated" &&
      session?.expires === "1970-01-01T00:00:00.000Z"
    ) {
      console.warn("⚠️ Invalid session detected — signing out...");
      signOut({ redirect: false });
    }
  }, [status, session]);

  return null;
}

export default function AuthProvider({ children }: AuthProviderProps) {
  return (
    <SessionProvider>
      <SessionGuard />
      {children}
    </SessionProvider>
  );
}
