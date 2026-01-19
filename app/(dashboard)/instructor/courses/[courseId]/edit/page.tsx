// app/instructor/courses/[courseId]/edit/page.tsx
import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import EditCourseForm from "@/components/instructor/EditCourseForm";  // ← create this next

export const metadata: Metadata = {
  title: "Edit Course | Instructor - LearnHub LMS",
  description: "Update course title, description, price, thumbnail, lessons, and settings.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default async function EditCoursePage({
  params,
}: {
  params: { courseId: string };
}) {
  const session = await getServerSession(authOptions);

  if (!session || session.user.role !== "INSTRUCTOR") {
    redirect("/login");
  }

  return (
    <div className="container max-w-7xl mx-auto py-8 px-4">
      <Suspense
        fallback={
          <div className="text-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary mx-auto mb-6"></div>
            <p className="text-lg text-gray-600 dark:text-gray-400">Loading course editor...</p>
          </div>
        }
      >
        <EditCourseForm courseId={params.courseId} />
      </Suspense>
    </div>
  );
}

export const dynamic = "force-dynamic";