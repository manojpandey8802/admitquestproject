"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useSession, signOut } from "next-auth/react";
import { getUserProfile } from "@/api/services/auth";

interface UserProfile {
  name?: string | null;
  email?: string | null;
  mobile?: string | null;
  status?: string | null;
  course_id?: number | null;
}

interface UserContextType {
  user: UserProfile | null;
  loading: boolean;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const { data: session, status } = useSession();

  useEffect(() => {
    const fetchUser = async () => {
      if (status === "loading") return; // Wait for session to load

      if (!session || !session.accessToken) {
        console.warn("No session or access token. Signing out.");
        await signOut({ redirect: false });
        setLoading(false);
        return;
      }

      try {
        const accessToken = session.accessToken;
        const response = await getUserProfile(accessToken);

        if (response.success && response.data) {
          console.log("Fetched user data:", response.data); // Debugging user data
          setUser(response.data); // Set user data in context
        } else {
          setUser(null);
        }
      } catch (error) {
        console.error("Error fetching user profile:", error);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [status, session]);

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
