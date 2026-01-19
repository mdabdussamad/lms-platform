// app/(dashboard)/instructor/page.tsx
import type { Metadata } from "next";
import DashboardLayout from "@/components/layout/dashboard-layout";
import { Button } from "@/components/ui/button";
import { BookOpen, DollarSign, Users, PlusCircle } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Instructor Dashboard | LearnHub LMS",
  description: "Manage your courses, track earnings, and view student progress.",
};

export default function InstructorDashboardPage() {
  // Mock stats (replace with real API fetch in production)
  const stats = {
    activeCourses: 4,
    totalStudents: 320,
    monthlyEarnings: 1245,
  };

  return (
    <DashboardLayout>
      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        <div className="bg-white dark:bg-slate-800 rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Active Courses</p>
              <p className="text-3xl font-bold mt-1">{stats.activeCourses}</p>
            </div>
            <BookOpen className="h-10 w-10 text-blue-600 dark:text-blue-400 opacity-30" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Students</p>
              <p className="text-3xl font-bold mt-1">{stats.totalStudents.toLocaleString()}</p>
            </div>
            <Users className="h-10 w-10 text-green-600 dark:text-green-400 opacity-30" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">This Month Earnings</p>
              <p className="text-3xl font-bold mt-1">${stats.monthlyEarnings.toLocaleString()}</p>
            </div>
            <DollarSign className="h-10 w-10 text-purple-600 dark:text-purple-400 opacity-30" />
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-800 rounded-lg shadow p-8">
          <h3 className="text-xl font-semibold mb-4">Create New Course</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Start sharing your knowledge with students worldwide.
          </p>
          <Button size="lg" asChild className="w-full">
            <Link href="/instructor/courses/create">
              <PlusCircle className="mr-2 h-5 w-5" />
              Create Course
            </Link>
          </Button>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-lg shadow p-8">
          <h3 className="text-xl font-semibold mb-4">Manage Existing Courses</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Edit lessons, update content, track student progress.
          </p>
          <Button variant="outline" size="lg" asChild className="w-full">
            <Link href="/instructor/courses">
              View My Courses
            </Link>
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
}