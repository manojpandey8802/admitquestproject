import CredentialsProvider from "next-auth/providers/credentials";
import fetchClient from "@/api/utils/fetchClient";
import type { JWT } from "next-auth/jwt";
import { getUserProfile } from "@/api/services/auth";

interface ExtendedToken extends JWT {
  accessToken?: string;
  accessTokenExpires?: number;
}

interface ExtendedSession {
  accessToken?: string;
  expires: string;
  userId?: string | null | object;
   user: {
    id: string | null;
    // you can add more user fields here as needed
  };
}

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
    token: accessToken 
  };
}
    }),
  ],

callbacks: {
  async jwt({ token, user }: { token: ExtendedToken; user?: { id: string; token?: string } }) {
    const currentTime = Date.now();

    // When user logs in, save userId and accessToken
    if (user) {
      token.userId = user.id;
      token.accessToken = user.token;
      token.accessTokenExpires = currentTime + 24 * 60 * 60 * 1000; // 1 day expiration
    }

    // Refresh token if expired
    if (token.accessTokenExpires && currentTime > token.accessTokenExpires) {
      try {
        const res = await fetchClient("/auth/refresh-token", {
          method: "POST",
          credentials: "include",
        });

        if (!res.ok) throw new Error("Refresh token request failed");

        const data = await res.json();
        token.accessToken = data.accessToken;
        token.accessTokenExpires = currentTime + 24 * 60 * 60 * 1000;
      } catch (err) {
        console.error("Token refresh failed:", err);
        token.accessToken = undefined;
        token.accessTokenExpires = undefined;
      }
    }

    // **IMPORTANT: Return the token object itself, not a new object**
    return token;
  },


  async session({ session, token }: { session: ExtendedSession; token: ExtendedToken }) {
    // Set session.user with id from token.userId (handle string or number)
    session.user = {
      id: token.userId ? String(token.userId) : null,
    };

    session.accessToken = token.accessToken;
    return session;
  },
},


  secret: process.env.NEXTAUTH_SECRET,

  pages: {
    signIn: "/login",
  },
};
