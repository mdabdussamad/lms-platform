// app/(dashboard)/admin/courses/page.tsx
import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import CoursesTable from "@/components/admin/CoursesTable";

// Metadata
export const metadata: Metadata = {
  title: "Courses Management | Admin - LearnHub LMS",
  description: "Manage all courses on the platform - publish, edit, delete.",
};

// Viewport (fixes mobile zoom issues)
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function AdminCoursesPage() {
  return (
    <DashboardLayout
      title="Course Management"
      description="Review, publish, edit, and delete courses platform-wide."
    >
      <Suspense
        fallback={
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-gray-600 dark:text-gray-400">Loading courses...</p>
          </div>
        }
      >
        <CoursesTable />
      </Suspense>
    </DashboardLayout>
  );
}