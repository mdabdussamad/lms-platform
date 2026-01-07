// app/proxy.ts
import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Security Middleware Function
function securityMiddleware(request: NextRequest) {
  const response = NextResponse.next();

  // Security headers (same as your old file)
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set(
    "Permissions-Policy",
    "camera=(), microphone=(), geolocation=(), interest-cohort=()"
  );

  // CSP only in production
  if (process.env.NODE_ENV === "production") {
    response.headers.set(
      "Content-Security-Policy",
      "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self'; connect-src 'self' https:;"
    );
  }

  // Rate limiting headers (informational)
  response.headers.set("X-RateLimit-Limit", "100");
  response.headers.set("X-RateLimit-Remaining", "99");
  response.headers.set("X-RateLimit-Reset", "60");

  return response;
}

// Main Auth Middleware (wrapped with withAuth)
const authMiddleware = withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const pathname = req.nextUrl.pathname;

    // Public routes — allow everyone
    if (
      pathname === "/" ||
      pathname.startsWith("/courses") ||
      pathname.startsWith("/api/courses") ||
      pathname.startsWith("/auth") ||
      pathname.startsWith("/login") ||
      pathname.startsWith("/register")
    ) {
      return securityMiddleware(req);
    }

    // Admin routes
    if (pathname.startsWith("/admin")) {
      if (token?.role !== "ADMIN") {
        return NextResponse.redirect(new URL("/", req.url));
      }
    }

    // Instructor routes
    if (pathname.startsWith("/instructor")) {
      if (token?.role !== "INSTRUCTOR" && token?.role !== "ADMIN") {
        return NextResponse.redirect(new URL("/", req.url));
      }
    }

    // Protected routes (require login)
    if (
      pathname.startsWith("/dashboard") ||
      pathname.startsWith("/learn") ||
      pathname.startsWith("/my-courses") ||
      pathname.startsWith("/profile")
    ) {
      if (!token) {
        return NextResponse.redirect(new URL("/login", req.url));
      }
    }

    // Apply security headers to all allowed requests
    return securityMiddleware(req);
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        const pathname = req.nextUrl.pathname;

        // Public routes are always authorized
        if (
          pathname === "/" ||
          pathname.startsWith("/courses") ||
          pathname.startsWith("/auth") ||
          pathname.startsWith("/login") ||
          pathname.startsWith("/register")
        ) {
          return true;
        }

        // All other routes require token
        return !!token;
      },
    },
  }
);

// Export with matcher
export default authMiddleware;

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api/auth (NextAuth routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico
     */
    "/((?!api/auth|_next/static|_next/image|favicon.ico).*)",
  ],
};