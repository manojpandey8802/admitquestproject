"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { getUserProfile } from "@/api/services/auth";

interface UserProfile {
  name?: string;
  email?: string;
  data?: string;
}

interface UserContextType {
  user: UserProfile | null;
  loading: boolean;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const router = useRouter();

  const { data: session, status } = useSession();

  useEffect(() => {
    const fetchUser = async () => {
      if (status === "loading") return;

      if (!session || !("accessToken" in session)) {
        console.warn("No session or access token. Signing out.");
        await signOut({ redirect: false });
        setLoading(false);
        return;
      }

      try {
        const accessToken = (session as { accessToken?: string }).accessToken;

        if (!accessToken) {
          throw new Error("Access token is undefined");
        }

        const { success, data, errorType } = await getUserProfile(accessToken);

        if (!success || !data) {
          if (errorType === "network" || errorType === "not_found") {
            console.error("User not found or API error. Signing out.");
            await signOut({ redirect: false });
          }
          setUser(null);
        } else {
          setUser(data);
        }
      } catch (error) {
        console.error("Unexpected error fetching user:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [status, session, router]);

  return (
    <UserContext.Provider value={{ user, loading }}>
      {loading ? null : children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
};
