declare module "next-auth" {
  interface Session {
    accessToken?: string; // Add accessToken to the Session type
    user?: {
      name?: string;
      email?: string;
      mobile?: string;
    };
  }
}