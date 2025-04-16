// src/app/api/auth/[...nextauth]/types/next-auth.d.ts

import { Session as NextAuthSession } from "next-auth";

declare module "next-auth" {
  interface Session extends NextAuthSession {
    accessToken?: string;  // Optional accessToken field
  }

  interface User {
    id: string;
    name?: string;
    email?: string;
    token?: string;
  }

  interface JWT {
    accessToken?: string;
    accessTokenExpires?: number;
    user?: {
      id: string;
      name?: string;
      email?: string;
    };
  }
}
