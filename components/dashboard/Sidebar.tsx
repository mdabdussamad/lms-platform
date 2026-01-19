// components/dashboard/Sidebar.tsx
"use client";

import { CheckCircle2, Circle, PlayCircle } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

interface Props {
  course?: any; // optional
  currentLessonId: string;
  setCurrentLessonId: (id: string) => void;
  userProgress?: any[]; // optional
  enrollment?: any; // optional
}

export function Sidebar({
  course,
  currentLessonId,
  setCurrentLessonId,
  userProgress = [], // fallback
  enrollment,
}: Props) {
  const completedIds = new Set(enrollment?.completedLessons || []);
  const progress = enrollment?.progress ?? 0;

  return (
    <div className="h-full flex flex-col">
      <div className="p-6 border-b">
        <h2 className="font-bold text-lg line-clamp-2">
          {course?.title || "Dashboard"}
        </h2>
        <div className="mt-4">
          <div className="text-sm text-muted-foreground mb-2">
            Progress: {progress.toFixed(0)}%
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div
              className="bg-primary h-2 rounded-full transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-4 space-y-2">
          {course?.lessons?.length ? (
            course.lessons.map((lesson: any) => {
              const isCurrent = lesson.id === currentLessonId;
              const isCompleted = completedIds.has(lesson.id);

              return (
                <button
                  key={lesson.id}
                  onClick={() => setCurrentLessonId(lesson.id)}
                  className={`w-full text-left p-4 rounded-lg border transition-all ${
                    isCurrent
                      ? "bg-primary text-primary-foreground border-primary"
                      : "hover:bg-accent"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {isCompleted ? (
                      <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0" />
                    ) : isCurrent ? (
                      <PlayCircle className="h-5 w-5 flex-shrink-0" />
                    ) : (
                      <Circle className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                    )}

                    <div className="min-w-0 flex-1">
                      <p className={`font-medium truncate ${isCurrent ? "text-primary-foreground" : ""}`}>
                        {lesson.title}
                      </p>
                      <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                        <span>Lesson {lesson.order}</span>
                        {lesson.duration && <span>• {lesson.duration} min</span>}
                      </div>
                    </div>
                  </div>
                </button>
              );
            })
          ) : (
            <div className="p-4 text-center text-muted-foreground">
              No course content available
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}