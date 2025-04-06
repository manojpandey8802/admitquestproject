import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";
import CONFIG from "@/config"; // ✅ Adjust this path as per your project

const protectedRoutes = ["/completeprofile"];

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const needsAuth = protectedRoutes.some((route) => pathname.startsWith(route));
  const token = await getToken({ req });

  if (needsAuth && !token) {
    // ✅ Use appBaseUrl from your config
    const loginUrl = `${CONFIG.appBaseUrl}/login`;
    console.log(loginUrl)
    return NextResponse.redirect(new URL(loginUrl));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/completeprofile"],
};
