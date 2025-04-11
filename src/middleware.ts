import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

export async function middleware(req: NextRequest) {
  const token = await getToken({ req });
  const { pathname } = req.nextUrl;

  const protectedPaths = ["/profile"];
  const isProtectedRoute = protectedPaths.some((path) =>
    pathname.startsWith(path)
  );

  // 🔒 If user is not logged in and tries to access protected route → redirect to /login
  if (!token && isProtectedRoute) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  // ✅ If user is logged in and tries to visit /login or /verification → redirect to /completeprofile
 

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/login",
    "/verification",
    "/completeprofile",
    "/profile", // 👈 Add protected routes here explicitly
  ],
};
