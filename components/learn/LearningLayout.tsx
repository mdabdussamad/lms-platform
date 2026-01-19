// components/learn/LearningLayout.tsx
"use client";

import { useState } from "react";
import { Sidebar } from "../dashboard/Sidebar";
import { LessonPlayer } from "./LessonPlayer";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import {ErrorBoundary} from "@/components/ErrorBoundary";
import type { Course, Enrollment, Lesson, Progress } from "@prisma/client";

interface Props {
  course: Course & { lessons: Lesson[] };
  enrollment: Enrollment;
  currentLesson: Lesson;
  userProgress: Pick<Progress, "lessonId" | "completed" | "watchedTime">[];
  userId: string;
  children?: React.ReactNode;
}

export default function LearningLayout({
  course,
  enrollment,
  currentLesson,
  userProgress,
  userId,
  children,
}: Props) {
  const [currentLessonId, setCurrentLessonId] = useState<string>(currentLesson.id);

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block w-80 border-r bg-card">
        <Sidebar
          course={course}
          currentLessonId={currentLessonId}
          setCurrentLessonId={setCurrentLessonId}
          userProgress={userProgress}
          enrollment={enrollment}
        />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Mobile Menu */}
        <div className="lg:hidden border-b p-4 flex items-center justify-between bg-card">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="p-0 w-80">
              <Sidebar
                course={course}
                currentLessonId={currentLessonId}
                setCurrentLessonId={setCurrentLessonId}
                userProgress={userProgress}
                enrollment={enrollment}
              />
            </SheetContent>
          </Sheet>

          <div className="text-sm font-medium">
            {course.title} • {enrollment.progress?.toFixed(0) || 0}% complete
          </div>
        </div>

        {/* Player Area */}
        <div className="flex-1 overflow-y-auto">
          {currentLesson ? (
            <ErrorBoundary>
            <LessonPlayer
              lesson={currentLesson} // ← includes quizzes
              courseId={course.id}
              userId={userId}
              enrollment={enrollment}
              nextLesson={course.lessons.find((l: any) => l.order > currentLesson.order)}
              prevLesson={course.lessons.find((l: any) => l.order < currentLesson.order)}
            />
            </ErrorBoundary>
          ) : (
            <div className="flex items-center justify-center h-full text-muted-foreground">
              Select a lesson to begin
            </div>
          )}
        </div>
      </div>
    </div>
  );
}