import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

export async function middleware(req: NextRequest) {
  const token = await getToken({ req });
  const { pathname } = req.nextUrl;
  console.log("middleToken:", token);
console.log("✅ Middleware triggered:", req.nextUrl.pathname);
  // 🔒 These routes need authentication
  const protectedPaths = ["/profile", "/completeprofile","/application","/application/preview","/paymentsuccess","/paymentfailed","/profile/applications"];
  const isProtectedRoute = protectedPaths.some((path) =>
    pathname.startsWith(path)
  );

  // 🔐 If user is NOT logged in and trying to access a protected page → redirect to /login
  if (!token && isProtectedRoute) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  // 🔄 If user IS logged in and trying to access /login or /verification → redirect to /completeprofile
  const authPages = ["/login", "/verification"];
  const isAuthPage = authPages.some((path) => pathname.startsWith(path));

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
    "/application",
    "/application/preview",
    "/paymentsuccess",
    "/paymentfailed"
  ],
};
