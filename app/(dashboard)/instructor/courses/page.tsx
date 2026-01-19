// app/(dashboard)/instructor/courses/page.tsx
import type { Metadata, Viewport } from "next";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "My Courses | Instructor - LearnHub LMS",
  description: "Create, edit, publish, and manage your courses.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function InstructorCoursesPage() {
  return (
    <DashboardLayout
      title="My Courses"
      description="View, edit, and create your teaching content."
    >
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Your Courses</h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Manage all your created and published courses
          </p>
        </div>
        <Button asChild size="lg">
          <Link href="/instructor/courses/create">
            <PlusCircle className="mr-2 h-5 w-5" />
            Create New Course
          </Link>
        </Button>
      </div>

      {/* Course list placeholder - replace with real table/component */}
      <div className="bg-white dark:bg-slate-800 rounded-lg shadow p-8 text-center">
        <h3 className="text-xl font-semibold mb-4">No courses yet</h3>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Start sharing your knowledge by creating your first course.
        </p>
        <Button asChild>
          <Link href="/instructor/courses/create">
            Create Your First Course
          </Link>
        </Button>
      </div>
    </DashboardLayout>
  );
}