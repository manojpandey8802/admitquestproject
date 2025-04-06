// pages/api/auth/[...nextauth].ts or app/api/auth/[...nextauth]/route.ts (based on your project structure)

import CredentialsProvider from "next-auth/providers/credentials"; // ✅ IMPORT THIS HERE
import { jwtDecode } from "jwt-decode";
import fetchClient from "@/api/utils/fetchClient";
import type { AuthOptions, Session } from "next-auth";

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

      if (user?.token) {
        token.accessToken = user.token;
        const decoded = jwtDecode<DecodedToken>(user.token);
        token.accessTokenExpires = decoded.exp * 1000;
      }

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

  // 👇👇👇 Add this 👇👇👇
  pages: {
    signIn: "/login",
  },
};
