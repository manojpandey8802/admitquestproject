import CredentialsProvider from "next-auth/providers/credentials";
import fetchClient from "@/api/utils/fetchClient";
import type { JWT } from "next-auth/jwt";

interface ExtendedToken extends JWT {
  accessToken?: string;
  accessTokenExpires?: number;
  mobile?: string;
}

interface ExtendedSession {
  accessToken?: string;
  mobile?: string;
  expires: string;
}

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        token: { label: "Token", type: "text" },
        mobile: { label: "Mobile", type: "number" }, // accept mobile
      },
      async authorize(credentials) {
        const { token, mobile } = credentials ?? {};
        if (!token) return null;

        // You can optionally validate the mobile number format here if needed

        return {
          id: "custom-user-id",
          token,
          mobile, // include mobile in returned user
        };
      },
    }),
  ],

  callbacks: {
    async jwt({
      token,
      user,
    }: {
      token: ExtendedToken;
      user?: { id: string; token?: string; mobile?: string };
    }) {
      const currentTime = Date.now();

      if (user?.mobile) {
        token.accessToken = user.token;
        token.mobile = user.mobile; // save mobile
        token.accessTokenExpires = currentTime + 60 * 60 * 1000;
      }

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
    }) {
      session.accessToken = token.accessToken as string;
      session.mobile = token.mobile as string; // ✅ add mobile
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
