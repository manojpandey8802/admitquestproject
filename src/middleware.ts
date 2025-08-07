import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

export async function middleware(req: NextRequest) {
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
  const response = NextResponse.next();
  const { pathname, searchParams } = req.nextUrl;
  const cookies = req.cookies;

   ["utm_source", "utm_medium", "utm_campaign"].forEach((param) => {
    const cookieName = `lead_${param}`;
    const paramValue = searchParams.get(param);
    if (paramValue && !cookies.has(cookieName)) {
      response.cookies.set(cookieName, paramValue, { path: "/" });
    }
  });

  const protectedPaths = [
    "/profile",
    "/completeprofile",
    "/application/preview",
    "/paymentsuccess",
    "/paymentfailed",
    "/profile/applications",
    "/post-submission-form",
    "/application",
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

 return response;
}

export const config = {
  matcher: ["/((?!_next|favicon.ico|images).*)"], // run on all pages, exclude static files
};
