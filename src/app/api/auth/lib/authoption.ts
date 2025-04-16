import CredentialsProvider from "next-auth/providers/credentials";
import fetchClient from "@/api/utils/fetchClient";
import type { JWT } from "next-auth/jwt";

interface ExtendedToken extends JWT {
  accessToken?: string;
  accessTokenExpires?: number;
}

interface ExtendedSession {
  accessToken?: string;
  expires: string;
}

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        token: { label: "Token", type: "text" },
      },
      async authorize(credentials) {
        const { token } = credentials ?? {};
        if (!token) return null;

        return {
          id: "custom-user-id",
          token,
        };
      }
    }),
  ],

  callbacks: {
    async jwt({
      token,
      user,
    }: {
      token: ExtendedToken;
      user?: { id: string; token?: string };
    }) {
      const currentTime = Date.now();

      // Set the token and expiration time when the user logs in
      if (user?.token) {
        token.accessToken = user.token;
        token.accessTokenExpires = currentTime + 24 * 60 * 60 * 1000;  // 1 day expiration
      }

      // If token is expired or about to expire, refresh the token
      if (token.accessTokenExpires && currentTime > token.accessTokenExpires) {
        try {
          const res = await fetchClient("/auth/refresh-token", {
            method: "POST",
            credentials: "include",
          });
      
          if (!res.ok) throw new Error("Refresh token request failed");
      
          const data = await res.json();
          token.accessToken = data.accessToken;
          token.accessTokenExpires = currentTime + 24 * 60 * 60 * 1000;  // Reset expiration to 1 day
      
        } catch (err) {
          console.error("Token refresh failed:", err);
          token.accessToken = undefined;
          token.accessTokenExpires = undefined;
        }
      }
    
      return token;
    },

    async session({
      session,
      token,
    }: {
      session: ExtendedSession;
      token: ExtendedToken;
    }) {
      session.accessToken = token.accessToken;
      return session;
    },
  },

  session: {
    strategy: "jwt" as const,
  },

  secret: process.env.NEXTAUTH_SECRET,

  pages: {
    signIn: "/login",
  },
};
