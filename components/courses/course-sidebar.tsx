// components/courses/course-sidebar.tsx
"use client";
import { useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  CheckCircle,
  Lock,
  PlayCircle,
  BookOpen,
  MessageSquare,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Progress } from "@/components/ui/progress";

interface CourseSidebarProps {
  course: any;
  enrollment: any;
  currentLesson: any;
  onLessonSelect: (lesson: any) => void;
}

export default function CourseSidebar({
  course,
  enrollment,
  currentLesson,
  onLessonSelect,
}: CourseSidebarProps) {
  const [expandedModules, setExpandedModules] = useState<string[]>([]);

  // Group lessons by modules (if we add module support)
  const modules = course.lessons.reduce((acc: any[], lesson: any, index: number) => {
    const moduleIndex = Math.floor(index / 5); // Temporary: 5 lessons per module
    if (!acc[moduleIndex]) {
      acc[moduleIndex] = {
        id: `module-${moduleIndex}`,
        title: `Module ${moduleIndex + 1}`,
        lessons: [],
      };
    }
    acc[moduleIndex].lessons.push(lesson);
    return acc;
  }, []);

  const toggleModule = (moduleId: string) => {
    setExpandedModules((prev) =>
      prev.includes(moduleId) ? prev.filter((id) => id !== moduleId) : [...prev, moduleId],
    );
  };

  const isLessonCompleted = (lessonId: string) => {
    return enrollment?.completedLessons?.includes(lessonId);
  };

  return (
    <div className="w-80 border-r bg-white overflow-y-auto">
      <div className="p-6 border-b">
        <h2 className="font-bold text-lg mb-2">{course.title}</h2>
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">Progress</span>
          <span className="font-semibold">{enrollment?.progress.toFixed(0)}%</span>
        </div>
        <Progress value={enrollment?.progress} className="h-2 mt-2" />
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-sm uppercase text-gray-500 mb-4">Course Content</h3>

        <div className="space-y-2">
          {modules.map((module: any) => (
            <div key={module.id} className="border rounded-lg overflow-hidden">
              <button
                onClick={() => toggleModule(module.id)}
                className="w-full px-4 py-3 flex items-center justify-between bg-gray-50 hover:bg-gray-100"
              >
                <div className="flex items-center">
                  {expandedModules.includes(module.id) ? (
                    <ChevronDown className="h-4 w-4 mr-2" />
                  ) : (
                    <ChevronRight className="h-4 w-4 mr-2" />
                  )}
                  <span className="font-medium">{module.title}</span>
                </div>
                <span className="text-sm text-gray-500">
                  {module.lessons.filter((l: any) => isLessonCompleted(l.id)).length}/
                  {module.lessons.length}
                </span>
              </button>

              {expandedModules.includes(module.id) && (
                <div className="border-t">
                  {module.lessons.map((lesson: any) => {
                    const isCompleted = isLessonCompleted(lesson.id);
                    const isCurrent = currentLesson?.id === lesson.id;

                    return (
                      <button
                        key={lesson.id}
                        onClick={() => onLessonSelect(lesson)}
                        className={cn(
                          "w-full px-4 py-3 flex items-center gap-3 text-left hover:bg-gray-50",
                          isCurrent && "bg-blue-50 border-l-4 border-blue-500",
                        )}
                      >
                        <div className="shrink-0">
                          {isCompleted ? (
                            <CheckCircle className="h-4 w-4 text-green-500" />
                          ) : isCurrent ? (
                            <PlayCircle className="h-4 w-4 text-blue-500" />
                          ) : (
                            <div className="h-4 w-4 rounded-full border border-gray-300" />
                          )}
                        </div>
                        <div className="flex-1">
                          <p
                            className={cn(
                              "text-sm font-medium",
                              isCompleted && "text-gray-500",
                              isCurrent && "text-blue-600",
                            )}
                          >
                            {lesson.title}
                          </p>
                          <p className="text-xs text-gray-500">
                            {Math.floor(lesson.duration / 60)}:
                            {(lesson.duration % 60).toString().padStart(2, "0")}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Course Resources */}
        <div className="mt-8">
          <h3 className="font-semibold text-sm uppercase text-gray-500 mb-4">Resources</h3>
          <div className="space-y-2">
            <button className="w-full px-4 py-3 flex items-center gap-3 text-left border rounded-lg hover:bg-gray-50">
              <div className="p-2 bg-blue-100 rounded">
                <BookOpen className="h-4 w-4 text-blue-600" />
              </div>
              <div>
                <p className="font-medium text-sm">Course Materials</p>
                <p className="text-xs text-gray-500">Downloadable resources</p>
              </div>
            </button>

            <button className="w-full px-4 py-3 flex items-center gap-3 text-left border rounded-lg hover:bg-gray-50">
              <div className="p-2 bg-green-100 rounded">
                <MessageSquare className="h-4 w-4 text-green-600" />
              </div>
              <div>
                <p className="font-medium text-sm">Q&A Forum</p>
                <p className="text-xs text-gray-500">Ask questions and discuss</p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
