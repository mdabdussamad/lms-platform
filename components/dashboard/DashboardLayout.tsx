// components/dashboard/DashboardLayout.tsx
"use client";

import { ReactNode, useState } from "react";
import { Sidebar } from "./Sidebar";
import { Course, Enrollment, Progress } from "@prisma/client";

interface DashboardLayoutProps {
  children: ReactNode;
  title?: string;
  description?: string;
  course?: Course;            // only for /learn/[courseId]
  enrollment?: Enrollment;    // only for /learn/[courseId]
  userProgress?: Progress[];  // only for /learn/[courseId]
}

export default function DashboardLayout({
  children,
  title,
  description,
  course,
  enrollment,
  userProgress,
}: DashboardLayoutProps) {
  const [currentLessonId, setCurrentLessonId] = useState("");
  const isCoursePage = !!course; // Sidebar only on course pages

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900">
      <div className="flex">
        {/* Sidebar: only for course/learning pages */}
        {isCoursePage && (
          <div className="hidden lg:block lg:w-64 lg:flex-shrink-0 border-r border-gray-200 dark:border-gray-800">
            <Sidebar
              course={course}
              currentLessonId={currentLessonId}
              setCurrentLessonId={setCurrentLessonId}
              userProgress={userProgress || []} // safe fallback
              enrollment={enrollment}
            />
          </div>
        )}

        {/* Main Content */}
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <header className="bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-gray-800 px-4 py-6 md:px-8">
            {title && (
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                {title}
              </h1>
            )}
            {description && (
              <p className="mt-1 text-gray-600 dark:text-gray-400">
                {description}
              </p>
            )}
          </header>

          <main className="p-4 md:p-6 lg:p-8 flex-1">{children}</main>
        </div>
      </div>
    </div>
  );
}