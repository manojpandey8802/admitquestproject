
import { Session } from "next-auth";
import "next-auth";  // Importing the module

declare module "next-auth" {
  interface Session {
    accessToken?: string; // Adding accessToken property to Session
  }
}
