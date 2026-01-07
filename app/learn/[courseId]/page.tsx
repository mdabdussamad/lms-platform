// app/learn/[courseId]/page.tsx
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import LessonPlayer from "@/components/courses/lesson-player";
import CourseSidebar from "@/components/courses/course-sidebar";
import LessonAITutor from "@/components/courses/lesson-ai-tutor";
import { Button } from "@/components/ui/button";
import { ArrowLeft, BookOpen, MessageSquare, X, Award, CheckCircle } from "lucide-react";
import Link from "next/link";

export default function LearnPage() {
  const params = useParams();
  const courseId = params.courseId as string;

  const [course, setCourse] = useState<any>(null);
  const [enrollment, setEnrollment] = useState<any>(null);
  const [currentLesson, setCurrentLesson] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAITutorOpen, setIsAITutorOpen] = useState(false);

  useEffect(() => {
    if (!courseId) return;

    const fetchCourseData = async () => {
      try {
        const [courseRes, enrollmentRes] = await Promise.all([
          fetch(`/api/courses/detail/${courseId}`),
          fetch(`/api/enrollments?courseId=${courseId}`),
        ]);

        if (!courseRes.ok || !enrollmentRes.ok) throw new Error("Failed to fetch");

        const courseData = await courseRes.json();
        const enrollmentData = await enrollmentRes.json();

        setCourse(courseData);
        setEnrollment(enrollmentData);

        const lessons = courseData.lessons || [];
        const completedLessons = enrollmentData?.completedLessons || [];

        const firstIncomplete = lessons.find(
          (lesson: any) => !completedLessons.includes(lesson.id)
        );

        setCurrentLesson(firstIncomplete || lessons[0] || null);
      } catch (error) {
        console.error("Error fetching course data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCourseData();
  }, [courseId]);

  const handleLessonComplete = (lessonId: string) => {
    if (!enrollment || !course?.lessons) return;

    const updatedCompleted = [...enrollment.completedLessons, lessonId];
    const newProgress = (updatedCompleted.length / course.lessons.length) * 100;

    setEnrollment({
      ...enrollment,
      completedLessons: updatedCompleted,
      progress: newProgress,
    });

    const currentIndex = course.lessons.findIndex((l: any) => l.id === lessonId);
    if (currentIndex < course.lessons.length - 1) {
      setCurrentLesson(course.lessons[currentIndex + 1]);
    }
  };

  const handleLessonSelect = (lesson: any) => {
    setCurrentLesson(lesson);
    setIsAITutorOpen(false);
  };

  // Certificate Download Function
  const handleDownloadCertificate = async () => {
    try {
      const res = await fetch("/api/certificate/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ courseId }),
      });

      if (!res.ok) {
        alert("Failed to generate certificate. Please try again.");
        return;
      }

      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${course?.title.replace(/[^a-z0-9]/gi, "_").toLowerCase()}_certificate.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Certificate download error:", error);
      alert("Something went wrong. Please try again.");
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-lg">Loading course...</p>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="container mx-auto px-6 py-12 text-center">
        <h1 className="text-3xl font-bold mb-4">Course not found</h1>
        <Link href="/courses">
          <Button>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Courses
          </Button>
        </Link>
      </div>
    );
  }

  if (!enrollment) {
    return (
      <div className="container mx-auto px-6 py-12 text-center">
        <h1 className="text-3xl font-bold mb-4">You are not enrolled in this course</h1>
        <p className="text-muted-foreground mb-8">
          Please enroll to access the learning materials.
        </p>
        <Link href={`/courses/${courseId}`}>
          <Button size="lg">Go to Course Page</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-background">
      {/* Left Sidebar */}
      <div className="hidden lg:block w-80 border-r bg-muted/40 overflow-y-auto">
        <CourseSidebar
          course={course}
          enrollment={enrollment}
          currentLesson={currentLesson}
          onLessonSelect={handleLessonSelect}
        />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 border-b bg-background">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex-1">
              <h1 className="text-xl font-bold truncate">{course.title}</h1>
              <p className="text-sm text-muted-foreground">
                Progress: {Math.round(enrollment.progress)}% •{" "}
                {enrollment.completedLessons.length}/{course.lessons.length} lessons
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Link href={`/courses/${courseId}`}>
                <Button variant="outline" size="sm">
                  <BookOpen className="mr-2 h-4 w-4" />
                  Overview
                </Button>
              </Link>

              <Button
                variant="default"
                size="sm"
                onClick={() => setIsAITutorOpen(!isAITutorOpen)}
              >
                <MessageSquare className="mr-2 h-4 w-4" />
                AI Tutor
              </Button>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 flex overflow-hidden">
          {/* Lesson Content */}
          <main className="flex-1 overflow-y-auto">
            <div className="container mx-auto px-6 py-8 max-w-5xl">
              {/* Certificate Section - When Course is Complete */}
              {enrollment.progress === 100 && (
                <div className="my-12 text-center">
                  <div className="inline-flex flex-col items-center gap-6 rounded-xl bg-green-50 dark:bg-green-900/20 p-8 border border-green-200 dark:border-green-800 max-w-2xl mx-auto">
                    <div className="text-center">
                      <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
                      <h2 className="text-3xl font-bold text-green-800 dark:text-green-400">
                        Congratulations!
                      </h2>
                      <p className="text-xl mt-4 text-green-700 dark:text-green-300">
                        You have successfully completed <strong>{course.title}</strong>
                      </p>
                    </div>

                    <Button
                      onClick={handleDownloadCertificate}
                      size="lg"
                      className="bg-green-600 hover:bg-green-700 text-white"
                    >
                      <Award className="mr-2 h-5 w-5" />
                      Download Your Certificate
                    </Button>
                  </div>
                </div>
              )}

              {currentLesson ? (
                <>
                  <div className="mb-8">
                    <h2 className="text-3xl font-bold mb-2">{currentLesson.title}</h2>
                    <p className="text-muted-foreground">
                      Lesson {course.lessons.findIndex((l: any) => l.id === currentLesson.id) + 1} of {course.lessons.length}
                    </p>
                  </div>

                  <LessonPlayer
                    courseId={courseId}
                    lesson={currentLesson}
                    enrollment={enrollment}
                    onComplete={() => handleLessonComplete(currentLesson.id)}
                  />

                  <div className="mt-10 flex justify-between">
                    <Button
                      variant="outline"
                      disabled={
                        course.lessons.findIndex((l: any) => l.id === currentLesson.id) === 0
                      }
                      onClick={() => {
                        const idx = course.lessons.findIndex((l: any) => l.id === currentLesson.id);
                        if (idx > 0) setCurrentLesson(course.lessons[idx - 1]);
                      }}
                    >
                      Previous Lesson
                    </Button>

                    <Button
                      disabled={
                        course.lessons.findIndex((l: any) => l.id === currentLesson.id) ===
                        course.lessons.length - 1
                      }
                      onClick={() => {
                        const idx = course.lessons.findIndex((l: any) => l.id === currentLesson.id);
                        if (idx < course.lessons.length - 1) setCurrentLesson(course.lessons[idx + 1]);
                      }}
                    >
                      Next Lesson
                    </Button>
                  </div>
                </>
              ) : (
                <div className="text-center py-20">
                  <BookOpen className="h-20 w-20 mx-auto text-muted-foreground mb-6" />
                  <h2 className="text-2xl font-bold mb-4">No Lessons Available</h2>
                  <p className="text-muted-foreground">This course doesn't have any lessons yet.</p>
                </div>
              )}
            </div>
          </main>

          {/* AI Tutor Panel */}
          <aside
            className={`${
              isAITutorOpen ? "translate-x-0" : "translate-x-full"
            } fixed inset-y-0 right-0 z-40 w-full max-w-md border-l bg-background shadow-xl transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0 lg:max-w-lg`}
          >
            <div className="flex h-full flex-col">
              <div className="flex items-center justify-between border-b p-4">
                <h3 className="text-lg font-semibold">AI Tutor</h3>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsAITutorOpen(false)}
                  className="lg:hidden"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
              <div className="flex-1 overflow-hidden">
                {currentLesson && course && (
                  <LessonAITutor
                    lessonTitle={currentLesson.title}
                    courseTitle={course.title}
                  />
                )}
              </div>
            </div>
          </aside>

          {/* Mobile Overlay */}
          {isAITutorOpen && (
            <div
              className="fixed inset-0 z-30 bg-black/50 lg:hidden"
              onClick={() => setIsAITutorOpen(false)}
            />
          )}
        </div>
      </div>
    </div>
  );
}