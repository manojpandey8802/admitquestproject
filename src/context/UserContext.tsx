"use client";

import React, { createContext, useContext, useState, useEffect,  useCallback, ReactNode } from "react";
import { useSession, signOut } from "next-auth/react";
import { getUserProfile } from "@/api/services/auth";

interface UserProfileData {
  admitted_institute_id?: number | null;
  course_id?: number | null;
  course_name?: string | null;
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
  course?: {
    id: number;
    name: string;
    degree?: {
      id: number;
      name: string;
    };
  };
}

interface UserContextType {
  user: UserProfileData | null;
  loading: boolean;
  fetchUser: () => Promise<void>;
  setUser?: (user: UserProfileData | null) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<UserProfileData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const { data: session, status } = useSession();

  const fetchUser = useCallback(async () => {
    if (status === "loading") return;
  
    if (status === "unauthenticated" || !session?.accessToken) {
      console.warn("User is unauthenticated or access token is missing. Signing out...");
      await signOut({ redirect: false });
      setLoading(false);
      return;
    }
    
  
    try {
      const accessToken = session.accessToken as string;
      const response = await getUserProfile(accessToken);
  
      if (response.success && response.user) {
        const parsedUser = {
          ...response.user,
          id: typeof response.user.id === "string" ? Number(response.user.id) : response.user.id,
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
  }, [session, status]);
  
  useEffect(() => {
    fetchUser();
  }, [status, session, fetchUser]);

  return (
    <UserContext.Provider value={{ user, loading, fetchUser, setUser }}>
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
