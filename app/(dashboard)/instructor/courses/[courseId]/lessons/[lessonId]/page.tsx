// app/(dashboard)/instructor/courses/[courseId]/lessons/[lessonId]/page.tsx
import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import LessonPlayer from "@/components/courses/lesson-player";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Edit, FileText, Clock, Eye, BarChart3, Loader2 } from "lucide-react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import StatCard from "@/components/dashboard/StatCard";

export const metadata: Metadata = {
  title: "Lesson Detail | Instructor - LearnHub LMS",
  description: "View lesson video, description, stats, and edit options.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

interface LessonPageProps {
  params: {
    courseId: string;
    lessonId: string;
  };
}

export default async function LessonDetailPage({ params }: LessonPageProps) {
  const session = await getServerSession(authOptions);

  if (!session || (session.user.role !== "INSTRUCTOR" && session.user.role !== "ADMIN")) {
    redirect("/login");
  }

  const { courseId, lessonId } = params;

  // Real Prisma fetch — only own course (instructor) or any (admin)
  const lesson = await prisma.lesson.findUnique({
    where: {
      id: lessonId,
      course: {
        id: courseId,
        instructorId: session.user.role === "ADMIN" ? undefined : session.user.id,
      },
    },
    include: {
      course: {
        select: {
          title: true,
          thumbnail: true,
        },
      },
      progress: {
        select: {
          completed: true,
        },
      },
    },
  });

  if (!lesson) {
    redirect("/instructor/courses");
  }

  // Safe stats calculation (progress is array → count completed)
  const progressRecords = lesson.progress || [];
  const views = progressRecords.length;
  const completedCount = progressRecords.filter((p) => p.completed).length;
  const completionRate = views > 0 ? Math.round((completedCount / views) * 100) + "%" : "0%";

  // Materials field does not exist in your schema → comment out or handle as empty
  // If you later add materials to Lesson model (e.g. Json or String[]), uncomment:
  // const materials = Array.isArray(lesson.materials) ? lesson.materials : [];

  return (
    <DashboardLayout
      title={lesson.title}
      description={`Lesson in ${lesson.course.title}`}
    >
      <div className="mb-8">
        <Button variant="ghost" asChild className="mb-6">
          <Link href={`/instructor/courses/${courseId}/edit`}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Course Edit
          </Link>
        </Button>

        <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
              {lesson.title}
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Lesson ID: {lessonId} • Duration:{" "}
              {lesson.duration
                ? `${Math.floor(lesson.duration / 60)}:${(lesson.duration % 60)
                    .toString()
                    .padStart(2, "0")}`
                : "Not set"}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="outline">
              <Link href={`/instructor/courses/${courseId}/lessons/${lessonId}/edit`}>
                <Edit className="mr-2 h-4 w-4" />
                Edit Lesson
              </Link>
            </Button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Video + Description */}
        <div className="lg:col-span-2 space-y-8">
          <div className="rounded-xl overflow-hidden shadow-2xl bg-black aspect-video">
            <Suspense fallback={<div className="h-full flex items-center justify-center"><Loader2 className="h-12 w-12 animate-spin text-primary" /></div>}>
              <LessonPlayer
                videoUrl={lesson.videoUrl || ""}
                title={lesson.title}
                posterUrl={lesson.course.thumbnail || undefined}
                onTimeUpdate={(time) => console.log("Watched time:", time)}
              />
            </Suspense>
          </div>

          <Card className="border-none shadow-lg">
            <CardHeader>
              <CardTitle>Description & Notes</CardTitle>
            </CardHeader>
            <CardContent className="prose dark:prose-invert max-w-none">
              <p>{lesson.description || "No description provided."}</p>
              {/* Materials block removed because field does not exist in your schema */}
              {/* If you add materials later, insert it here */}
            </CardContent>
          </Card>
        </div>

        {/* Sidebar Info */}
        <div className="space-y-6">
          <Card className="border-none shadow-lg">
            <CardHeader>
              <CardTitle>Lesson Info</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-gray-500 dark:text-gray-400" />
                <span className="text-gray-700 dark:text-gray-300">
                  Duration:{" "}
                  {lesson.duration
                    ? `${Math.floor(lesson.duration / 60)}:${(lesson.duration % 60)
                        .toString()
                        .padStart(2, "0")}`
                    : "Not set"}
                </span>
              </div>

              {/* Materials info removed because field does not exist */}
            </CardContent>
          </Card>

          {/* Stats */}
          <StatCard
            title="Student Views"
            value={views.toLocaleString()}
            icon={<Eye className="h-6 w-6" />}
            description="Total views this month"
            trend="up"
            trendValue="+18%"
          />
          <StatCard
            title="Completion Rate"
            value={completionRate}
            icon={<BarChart3 className="h-6 w-6" />}
            description="Students who finished"
            variant="success"
          />
        </div>
      </div>
    </DashboardLayout>
  );
}