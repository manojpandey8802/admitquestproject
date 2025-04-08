import CredentialsProvider from "next-auth/providers/credentials";
import fetchClient from "@/api/utils/fetchClient";
import type { AuthOptions, Session, User, Account } from "next-auth";
import type { JWT } from "next-auth/jwt";

interface ExtendedToken extends JWT {
  accessToken?: string;
  accessTokenExpires?: number;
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
      async authorize(credentials, req) {
        const { token } = credentials ?? {};
        if (!token) return null;
      
        return {
          id: "custom-user-id", // Must exist — can be static if you're not decoding
          token,                // Optional — passed to jwt callback
        };
      }
      
    }),
  ],

  callbacks: {
    async jwt({
      token,
      user,
      account,
    }: {
      token: ExtendedToken;
      user?: User & { token?: string };
      account?: Account | null;
    }): Promise<ExtendedToken> {
      const currentTime = Date.now();

      // First login
      if (user?.token) {
        token.accessToken = user.token;
        token.accessTokenExpires = currentTime + 60 * 60 * 1000; // 1 hour fallback
      }

      // Refresh logic
      if (token.accessTokenExpires && currentTime > token.accessTokenExpires) {
        try {
          const res = await fetchClient("/auth/refresh-token", {
            method: "POST",
            credentials: "include",
          });

          if (!res.ok) throw new Error("Refresh token request failed");

          const data = await res.json();
          token.accessToken = data.accessToken;
          token.accessTokenExpires = currentTime + 60 * 60 * 1000;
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
    }): Promise<ExtendedSession> {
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
