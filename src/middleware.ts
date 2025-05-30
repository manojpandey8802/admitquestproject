import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

export async function middleware(req: NextRequest) {
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
  console.log(token)
  const { pathname } = req.nextUrl;

  const protectedPaths = [
    "/profile",
    "/completeprofile",
    "/application/preview",
    "/paymentsuccess",
    "/paymentfailed",
    "/profile/applications",
  ];

  const isProtectedRoute = protectedPaths.some(path => pathname.startsWith(path));

  if (!token && isProtectedRoute) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  const authPages = ["/login", "/verification"];
  const isAuthPage = authPages.some(path => pathname.startsWith(path));

  if (token && isAuthPage) {
    return NextResponse.redirect(new URL("/profile", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/login",
    "/verification",
    "/completeprofile",
    "/profile",
    "/profile/applications",
    "/application/preview",
    "/paymentsuccess",
    "/paymentfailed",
  ],
};
