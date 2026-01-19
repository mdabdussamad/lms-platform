// app/(dashboard)/instructor/courses/[courseId]/page.tsx
import type { Metadata, Viewport } from "next";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import StatCard from "@/components/dashboard/StatCard";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Edit, BarChart2, DollarSign, Users, Star, TrendingUp } from "lucide-react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface Props {
  params: { courseId: string };
}

export const metadata: Metadata = {
  title: "Course Overview | Instructor - LearnHub LMS",
  description: "Manage content, students, earnings, and performance for this course.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function CourseDetailPage({ params }: Props) {
  const { courseId } = params;

  // In production: Fetch real course data from API
  // const course = await fetchCourse(courseId);
  // const title = course.title || "Untitled Course";

  const mockCourse = {
    title: "Next.js Masterclass",
    enrolledStudents: 128,
    totalEarnings: 2450,
    averageRating: "4.8 / 5",
    completionRate: "76%",
  };

  return (
    <DashboardLayout
      title="Course Overview"
      description="Manage content, students, earnings, and performance for this course."
    >
      <div className="mb-8">
        <Button variant="ghost" asChild className="mb-4">
          <Link href="/instructor/courses">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Courses
          </Link>
        </Button>

        <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              {mockCourse.title}
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Course ID: {courseId}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="outline">
              <Link href={`/instructor/courses/${courseId}/edit`}>
                <Edit className="mr-2 h-4 w-4" />
                Edit Course
              </Link>
            </Button>
            <Button variant="outline">
              <BarChart2 className="mr-2 h-4 w-4" />
              Analytics
            </Button>
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <StatCard
          title="Enrolled Students"
          value={mockCourse.enrolledStudents.toLocaleString()}
          icon={<Users className="h-6 w-6" />}
        />
        <StatCard
          title="Total Earnings"
          value={`$${mockCourse.totalEarnings.toLocaleString()}`}
          icon={<DollarSign className="h-6 w-6" />}
          trend="up"
          trendValue="+12% this month"
        />
        <StatCard
          title="Average Rating"
          value={mockCourse.averageRating}
          icon={<Star className="h-6 w-6 text-yellow-500" />}
        />
        <StatCard
          title="Completion Rate"
          value={mockCourse.completionRate}
          icon={<TrendingUp className="h-6 w-6 text-green-600" />}
        />
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="border-none shadow-lg hover:shadow-xl transition-all">
          <CardHeader>
            <CardTitle>Lessons & Curriculum</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Manage lessons, videos, materials, quizzes, and order.
            </p>
            <Button asChild className="w-full">
              <Link href={`/instructor/courses/${courseId}/lessons`}>
                View & Manage Lessons
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="border-none shadow-lg hover:shadow-xl transition-all">
          <CardHeader>
            <CardTitle>Course Settings</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Update pricing, thumbnail, publish status, SEO, and more.
            </p>
            <Button asChild variant="outline" className="w-full">
              <Link href={`/instructor/courses/${courseId}/edit`}>
                Edit Course Settings
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}