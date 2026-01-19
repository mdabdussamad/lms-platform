// app/(dashboard)/page.tsx
import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import AdminDashboard from "@/components/admin/AdminDashboard";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";

// Metadata (page-specific override)
export const metadata: Metadata = {
  title: "Dashboard | LearnHub LMS",
  description: "Overview of your learning progress, courses, earnings, and admin tools.",
};

// Viewport (fixes mobile zoom issues)
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  // Redirect unauthenticated users
  if (!session) {
    redirect("/login");
  }

  // Redirect non-admin/instructor roles
  if (!["ADMIN", "INSTRUCTOR"].includes(session.user.role)) {
    redirect("/login");
  }

  // Optional: non-admins go to instructor dashboard
  if (session.user.role !== "ADMIN") {
    redirect("/dashboard/instructor");
  }

  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-gray-50 dark:bg-slate-950 p-4 md:p-8">
          <div className="container mx-auto space-y-8">
            {/* Stat Cards Skeleton */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="h-32 w-full bg-gray-200 dark:bg-slate-800 rounded-xl animate-pulse"
                />
              ))}
            </div>

            {/* Chart Skeleton */}
            <div className="h-96 w-full bg-gray-200 dark:bg-slate-800 rounded-xl animate-pulse" />

            {/* Recent Activity Skeleton */}
            <div className="h-48 w-full bg-gray-200 dark:bg-slate-800 rounded-xl animate-pulse" />
          </div>
        </div>
      }
    >
      <AdminDashboard />
    </Suspense>
  );
}

// Force dynamic rendering (important for session/auth)
export const dynamic = "force-dynamic";