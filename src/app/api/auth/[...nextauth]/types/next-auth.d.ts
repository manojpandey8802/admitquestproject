import NextAuth from "next-auth";

declare module "next-auth" {
  interface Session {
    accessToken?: string;
    user?: {
      id: string;
      name?: string;
      email?: string;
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
