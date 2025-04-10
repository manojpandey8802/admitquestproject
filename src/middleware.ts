import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

export async function middleware(req: NextRequest) {
  const token = await getToken({ req });
  const pathname = req.nextUrl.pathname;

  const protectedPaths = ["/completeprofile"];
  const isProtected = protectedPaths.some((path) => pathname.startsWith(path));

  if (!token && isProtected) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  if (
    token &&
    (pathname === "/login" || pathname === "/verification")
  ) {
    return NextResponse.redirect(new URL("/completeprofile", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/login", "/verification", "/completeprofile"],
};
