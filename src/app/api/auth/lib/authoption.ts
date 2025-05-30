import CredentialsProvider from "next-auth/providers/credentials";
import fetchClient from "@/api/utils/fetchClient";
import type { Session, User } from "next-auth";
import type { JWT } from "next-auth/jwt";
import { getUserProfile } from "@/api/services/auth";



export const authOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        token: { label: "Token", type: "text" },
      },
     async authorize(credentials) {
      const { token: accessToken } = credentials ?? {};
      if (!accessToken) return null;
      const { success, user } = await getUserProfile(accessToken);
      if (!success || !user?.id) return null;

      return {
        id: user.id,
        name: user.name ?? undefined,   
        email: user.email ?? undefined,
        token: accessToken,
      };
    }

    }),
  ],

  callbacks: {
  async jwt({
    token,
    user,
  }: {
    token: JWT;
    user?: User;
  }) {
    const currentTime = Date.now();

    // On login, save user info and access token
    if (user?.token) {
      token.userId = user.id;
      token.accessToken = user.token;
      token.accessTokenExpires = currentTime + 24 * 60 * 60 * 1000; // 1 day
    }

    // Refresh token if expired or near expiry (within 5 minutes)
   if (
      typeof token.accessTokenExpires === "number" &&
      currentTime > token.accessTokenExpires - 5 * 60 * 1000
    ){
      try {
        const res = await fetchClient("/auth/refresh-token", {
          method: "POST",
          credentials: "include",
        });

        if (!res.ok) throw new Error("Refresh token request failed");

        const data = await res.json();

        token.accessToken = data.accessToken;
        token.accessTokenExpires = currentTime + 24 * 60 * 60 * 1000; // reset expiration
      } catch (err) {
        console.error("Token refresh failed:", err);
        token.accessToken = undefined;
        token.accessTokenExpires = undefined;
      }
    }

    return token;
  },


   async session({ session, token }: { session: Session; token: JWT }) {
  if (session.user) {
    session.user.id = token.userId ? String(token.userId) : "";
  } else {
    session.user = { id: token.userId ? String(token.userId) : "", name: null, email: null, image: null };
  }
  session.accessToken = typeof token.accessToken === "string" ? token.accessToken : undefined;

  return session;
}

},

  session: {
    strategy: "jwt" as const,
  },

  secret: process.env.NEXTAUTH_SECRET,

  pages: {
    signIn: "/login",
  },
};