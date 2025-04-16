"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useSession, signOut } from "next-auth/react";
import { getUserProfile } from "@/api/services/auth";

interface UserProfileData {
  admitted_institute_id?: number | null;
  course_id?: number | null;
  course_name?:string | null
  created_at?: string;
  deleted_at?: string | null;
  email: string | null;
  id: number;
  image?: string | null;
  ip_address?: string | null;
  is_email_verified?: boolean;
  is_mobile_verified?: boolean;
  lead_utm_campaign?: string | null;
  lead_utm_medium?: string | null;
  lead_utm_source?: string | null;
  mobile?: string | null;
  name: string | null;
  otp?: string | null;
  otp_expiry?: string;
  status?: string;
  updated_at?: string;
}
interface UserContextType {
  user: UserProfileData | null; // Direct user object
  value?: string;
  loading: boolean;
  setUser?: (user: UserProfileData | null) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<UserProfileData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const { data: session, status } = useSession();

  useEffect(() => {
    const fetchUser = async () => {
      if (status === "loading") return;

      if (!session || !("accessToken" in session)) {
        console.warn("No session or access token. Signing out...");
        await signOut({ redirect: false });
        setLoading(false);
        return;
      }

      try {
        const accessToken = session.accessToken as string;
        const response = await getUserProfile(accessToken);

        console.log("API Response:", response);

        if (response.success && response.data) {
          const parsedUser = {
            ...response.data,
            id: typeof response.data.id === 'string' ? Number(response.data.id) : response.data.id, // Convert if it's a string
          };
          setUser(parsedUser);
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
