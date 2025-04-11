"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { getSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { getUserProfile } from "../api/services/auth";

interface UserProfile {
  name?: string;
  email?: string;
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

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const session = await getSession();
  
        if (!session || !("accessToken" in session)) {
          console.warn("No session or access token. Redirecting to /login.");
          router.push("/login");
          return;
        }
  
        const accessToken = (session as any).accessToken as string;
        const { success, data, errorType } = await getUserProfile(accessToken);
  
        if (!success || !data) {
          if (errorType === "network" || errorType === "not_found") {
            console.error("API error or user not found. Redirecting to /login.");
  
            // ✅ Clear user_mobile if not_found
            if (errorType === "not_found") {
              localStorage.removeItem("user_mobile");
            }
  
            router.push("/login");
          }
          setUser(null);
          return;
        }
  
        setUser(data);
      } catch (error) {
        console.error("Unexpected error fetching user:", error);
        router.push("/login");
      } finally {
        setLoading(false);
      }
    };
  
    fetchUser();
  }, [router]);
  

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
