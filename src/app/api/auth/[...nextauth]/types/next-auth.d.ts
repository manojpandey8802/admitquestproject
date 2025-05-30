

import { Session as NextAuthSession } from "next-auth";

declare module "next-auth" {
  interface Session extends NextAuthSession {
    accessToken?: string;  // Optional accessToken field
     user: {
      id: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
    };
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