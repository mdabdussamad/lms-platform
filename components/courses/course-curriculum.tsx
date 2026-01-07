// components/courses/course-curriculum.tsx
"use client";

import { useState } from "react";
import { 
  ChevronDown, 
  ChevronUp, 
  Lock, 
  PlayCircle, 
  CheckCircle, 
  Clock,
  FileText,
  Download,
  BarChart
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

interface Lesson {
  id: string;
  title: string;
  description?: string;
  duration: number;
  order: number;
  isPreview: boolean;
  isCompleted?: boolean;
  type: 'video' | 'article' | 'quiz' | 'assignment';
  resources?: Array<{
    id: string;
    title: string;
    type: string;
    url: string;
    size?: number;
  }>;
}

interface Section {
  id: string;
  title: string;
  description?: string;
  lessons: Lesson[];
  isExpanded?: boolean;
}

interface CourseCurriculumProps {
  sections: Section[];
  totalLessons: number;
  totalDuration: number;
  completedLessons: number;
  isEnrolled: boolean;
  courseId: string;
  onLessonClick?: (lessonId: string) => void;
}

export default function CourseCurriculum({
  sections: initialSections,
  totalLessons,
  totalDuration,
  completedLessons,
  isEnrolled,
  courseId,
  onLessonClick,
}: CourseCurriculumProps) {
  const [sections, setSections] = useState<Section[]>(
    initialSections.map(section => ({
      ...section,
      isExpanded: section.id === initialSections[0]?.id,
    }))
  );

  const [expandedSections, setExpandedSections] = useState<Set<string>>(
    new Set([initialSections[0]?.id])
  );

  const toggleSection = (sectionId: string) => {
    setExpandedSections(prev => {
      const next = new Set(prev);
      if (next.has(sectionId)) {
        next.delete(sectionId);
      } else {
        next.add(sectionId);
      }
      return next;
    });
  };

  const expandAllSections = () => {
    setExpandedSections(new Set(sections.map(s => s.id)));
  };

  const collapseAllSections = () => {
    setExpandedSections(new Set());
  };

  const getLessonIcon = (type: Lesson['type']) => {
    switch (type) {
      case 'video':
        return <PlayCircle className="h-5 w-5 text-blue-500" />;
      case 'article':
        return <FileText className="h-5 w-5 text-green-500" />;
      case 'quiz':
        return <BarChart className="h-5 w-5 text-purple-500" />;
      case 'assignment':
        return <Download className="h-5 w-5 text-orange-500" />;
      default:
        return <PlayCircle className="h-5 w-5 text-gray-500" />;
    }
  };

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return `${hours}h ${mins}m`;
    }
    return `${mins}m`;
  };

  const progressPercentage = totalLessons > 0 
    ? Math.round((completedLessons / totalLessons) * 100)
    : 0;

  return (
    <div className="bg-white dark:bg-gray-900 rounded-xl border dark:border-gray-800 shadow-sm">
      <div className="p-6 border-b dark:border-gray-800">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Course Curriculum
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              {totalLessons} lessons • {formatDuration(totalDuration)}
            </p>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-32">
                <Progress value={progressPercentage} className="h-2" />
              </div>
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                {progressPercentage}%
              </span>
            </div>
            
            <div className="flex space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={expandAllSections}
                className="text-sm"
              >
                Expand All
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={collapseAllSections}
                className="text-sm"
              >
                Collapse All
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="divide-y dark:divide-gray-800">
        {sections.map((section) => (
          <div key={section.id} className="overflow-hidden">
            {/* Section Header */}
            <button
              onClick={() => toggleSection(section.id)}
              className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            >
              <div className="flex items-start space-x-4">
                <div className="shrink-0">
                  {expandedSections.has(section.id) ? (
                    <ChevronUp className="h-5 w-5 text-gray-500" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-gray-500" />
                  )}
                </div>
                <div className="text-left">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {section.title}
                  </h3>
                  {section.description && (
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      {section.description}
                    </p>
                  )}
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {section.lessons.length} lessons
                </span>
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {formatDuration(
                    section.lessons.reduce((sum, lesson) => sum + lesson.duration, 0)
                  )}
                </span>
              </div>
            </button>

            {/* Section Content */}
            {expandedSections.has(section.id) && (
              <div className="px-6 pb-4">
                <div className="space-y-3">
                  {section.lessons.map((lesson) => {
                    const canAccess = isEnrolled || lesson.isPreview;
                    
                    return (
                      <div
                        key={lesson.id}
                        className={`group flex items-center justify-between p-4 rounded-lg border dark:border-gray-800 ${
                          canAccess
                            ? 'hover:bg-blue-50 dark:hover:bg-blue-900/20 cursor-pointer'
                            : 'bg-gray-50 dark:bg-gray-800/50'
                        } transition-colors`}
                        onClick={() => canAccess && onLessonClick?.(lesson.id)}
                      >
                        <div className="flex items-start space-x-4 flex-1">
                          <div className="shrink-0 pt-0.5">
                            {lesson.isCompleted ? (
                              <CheckCircle className="h-5 w-5 text-green-500" />
                            ) : (
                              getLessonIcon(lesson.type)
                            )}
                          </div>
                          
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center space-x-2">
                              <h4 className={`font-medium ${
                                canAccess
                                  ? 'text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400'
                                  : 'text-gray-500 dark:text-gray-400'
                              }`}>
                                {lesson.title}
                              </h4>
                              {lesson.isPreview && (
                                <Badge variant="outline" className="text-xs">
                                  Preview
                                </Badge>
                              )}
                              {!canAccess && (
                                <Lock className="h-4 w-4 text-gray-400" />
                              )}
                            </div>
                            
                            {lesson.description && (
                              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                                {lesson.description}
                              </p>
                            )}
                            
                            {lesson.resources && lesson.resources.length > 0 && (
                              <div className="flex flex-wrap gap-2 mt-2">
                                {lesson.resources.map((resource) => (
                                  <Badge
                                    key={resource.id}
                                    variant="secondary"
                                    className="text-xs"
                                  >
                                    {resource.type}
                                  </Badge>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center space-x-1 text-sm text-gray-500 dark:text-gray-400">
                            <Clock className="h-4 w-4" />
                            <span>{formatDuration(lesson.duration)}</span>
                          </div>
                          
                          {!canAccess && (
                            <Lock className="h-5 w-5 text-gray-400" />
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Summary Stats */}
      <div className="px-6 py-4 border-t dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50 rounded-b-xl">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {totalLessons}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Total Lessons
            </p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {completedLessons}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Completed
            </p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {formatDuration(totalDuration)}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Total Duration
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Loading skeleton
export function CourseCurriculumSkeleton() {
  return (
    <div className="bg-white dark:bg-gray-900 rounded-xl border dark:border-gray-800 shadow-sm">
      <div className="p-6 border-b dark:border-gray-800">
        <div className="h-8 w-48 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
      </div>
      <div className="divide-y dark:divide-gray-800">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="p-6">
            <div className="h-6 w-64 bg-gray-200 dark:bg-gray-700 rounded animate-pulse mb-4" />
            <div className="space-y-3">
              {[...Array(2)].map((_, j) => (
                <div key={j} className="h-16 bg-gray-100 dark:bg-gray-800 rounded animate-pulse" />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}