import { DefaultSession, DefaultJWT } from "next-auth";

declare module "next-auth" {
  interface Session extends DefaultSession {
    accessToken?: string;
    user: {
      id: string;           // required
      name?: string | null; // optional, can be null
      email?: string | null;
      image?: string | null;
    };
  }

  interface User {
    id: string;         // required
    name?: string;      // optional string (should avoid null here)
    email?: string;     // optional string
    token?: string;     // optional string
  }
}

declare module "next-auth/jwt" {
  interface JWT extends DefaultJWT {
    accessToken?: string;
    accessTokenExpires?: number;
    userId?: string;
    user?: {
      id: string;
      name?: string;    // optional string, avoid null here too
      email?: string;
    };
  }
}
