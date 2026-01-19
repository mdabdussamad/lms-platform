// proxy.ts
import { withAuth } from "next-auth/middleware";
import { NextRequest, NextResponse } from "next/server";

export default withAuth(
  function proxy(req: NextRequest) {
    const { pathname } = req.nextUrl;
    const token = (req as any).nextauth?.token; // type assertion (safe)
    const role = token?.role as string | undefined;

    // Public routes - skip auth & redirects
    if (
      pathname === "/" ||
      pathname.startsWith("/courses") ||
      pathname === "/about" ||
      pathname === "/contact" ||
      pathname.startsWith("/api/auth") ||
      pathname.startsWith("/_next") ||
      pathname.startsWith("/favicon") ||
      pathname.startsWith("/logo") ||
      pathname.includes(".")
    ) {
      return NextResponse.next();
    }

    // Protected routes
    const protectedPrefixes = [
      "/student",
      "/instructor",
      "/admin",
      "/dashboard",
      "/profile",
      "/learn",
    ];

    const isProtected = protectedPrefixes.some((prefix) =>
      pathname.startsWith(prefix)
    );

    if (isProtected) {
      if (!token) {
        const loginUrl = new URL("/login", req.url);
        loginUrl.searchParams.set("callbackUrl", pathname);
        return NextResponse.redirect(loginUrl);
      }

      // Role checks – prevent loop by checking if already on correct path
      if (pathname.startsWith("/admin") && role !== "ADMIN" && !pathname.startsWith("/student")) {
        return NextResponse.redirect(new URL("/student", req.url));
      }

      if (pathname.startsWith("/instructor") && role !== "INSTRUCTOR" && role !== "ADMIN" && !pathname.startsWith("/student")) {
        return NextResponse.redirect(new URL("/student", req.url));
      }

      if ((pathname.startsWith("/instructor") || pathname.startsWith("/admin")) && role === "STUDENT" && !pathname.startsWith("/student")) {
        return NextResponse.redirect(new URL("/student", req.url));
      }
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token,
    },
  }
);

export const config = {
  matcher: [
    "/student/:path*",
    "/instructor/:path*",
    "/admin/:path*",
    "/dashboard/:path*",
    "/profile/:path*",
    "/learn/:path*",
  ],
};