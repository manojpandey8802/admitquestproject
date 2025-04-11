import NextAuth from "next-auth";

declare module "next-auth" {
  interface Session {
    accessToken?: string;
    mobile?: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    accessToken?: string;
    accessTokenExpires?: number;
    mobile?: string;
  }
}
