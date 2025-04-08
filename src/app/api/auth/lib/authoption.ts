import CredentialsProvider from "next-auth/providers/credentials";
import { jwtDecode } from "jwt-decode";
import fetchClient from "@/api/utils/fetchClient";
import type { AuthOptions, Session } from "next-auth";

interface DecodedToken {
  exp: number;
  [key: string]: any;
}

interface ExtendedToken {
  accessToken?: string;
  accessTokenExpires?: number;
  [key: string]: any;
}

interface ExtendedSession extends Session {
  accessToken?: string;
}

export const authOptions: AuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        token: { label: "Token", type: "text" },
      },
      async authorize(credentials) {
        const { token } = credentials ?? {};
        if (!token) return null;

        try {
          const decoded = jwtDecode(token) as DecodedToken;
          return {
            id: decoded?.sub || "user",
            name: decoded?.name || "User",
            email: decoded?.email || undefined,
            token,
            exp: decoded.exp,
          };
        } catch (error) {
          return null;
        }
      },
    }),
  ],
  callbacks: {
   
    async jwt({ token, user }: { token: ExtendedToken; user?: any }) {
        const currentTime = Date.now();
      
        // 👇 First-time login
        if (user?.token) {
          token.accessToken = user.token;
          const decoded = jwtDecode<DecodedToken>(user.token);
          token.accessTokenExpires = decoded.exp * 1000;
        }
      
        // 👇 Already logged in, check if token is expired
        if (token.accessTokenExpires && currentTime > token.accessTokenExpires) {
          try {
            const res = await fetchClient("/auth/refresh-token", {
              method: "POST",
              credentials: "include",
            });
      
            if (!res.ok) throw new Error("Refresh token request failed");
      
            const data = await res.json();
            const newDecoded = jwtDecode<DecodedToken>(data.accessToken);
      
            token.accessToken = data.accessToken;
            token.accessTokenExpires = newDecoded.exp * 1000;
          } catch (err) {
            console.error("Failed to refresh token:", err);
            // Optional: Invalidate token
            token.accessToken = undefined;
            token.accessTokenExpires = undefined;
          }
        }
      
        return token;
      },

    async session({ session, token }: { session: ExtendedSession; token: ExtendedToken }) {
      session.accessToken = token.accessToken;
      return session;
    },
  },
  session: {
    strategy: "jwt",
  },
secret: process.env.NEXTAUTH_SECRET,

 pages: {
    signIn: "/login",
  },
};
