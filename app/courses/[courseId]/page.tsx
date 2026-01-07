// app/courses/[courseId]/page.tsx
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  BookOpen,
  Clock,
  Users,
  DollarSign,
  Star,
  PlayCircle,
} from "lucide-react";
import Link from "next/link";
import BuyCourseButton from "@/components/courses/BuyCourseButton";

// Force dynamic rendering to ensure params are available (critical fix for Turbopack)
export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ courseId: string }>; // ← params is a Promise in Next.js 16+
}

const handleCheckout = async (courseId: string) => {
  try {
    const res = await fetch("/api/stripe/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ courseId }),
    });

    const { url } = await res.json();
    window.location.href = url;
  } catch (error) {
    console.error("Checkout failed:", error);
  }
};

export default async function CourseDetailPage({ params }: PageProps) {
  // Await params (required in Next.js 16+ with Turbopack)
  const { courseId } = await params;

  // Safety check - if courseId is missing or invalid
  if (!courseId || typeof courseId !== "string") {
    notFound();
  }

  const course = await prisma.course.findUnique({
    where: { id: courseId },
    include: {
      instructor: {
        select: { id: true, name: true, image: true, bio: true },
      },
      lessons: {
        orderBy: { order: "asc" },
        select: { id: true, title: true, duration: true },
      },
      _count: { select: { enrollments: true, reviews: true } },
      reviews: {
        take: 5,
        include: { user: { select: { name: true } } },
        orderBy: { createdAt: "desc" },
      },
    },
  });

  // If course not found or not published → 404
  if (!course || !course.published) {
    notFound();
  }

  const totalDuration = course.lessons.reduce(
    (acc, l) => acc + (l.duration || 0),
    0
  );
  const avgRating = course.averageRating || 4.8;

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Header */}
          <div>
            <Badge className="mb-4">{course.category}</Badge>
            <h1 className="text-4xl font-bold mb-4">{course.title}</h1>
            <p className="text-xl text-muted-foreground mb-6">
              {course.description}
            </p>

            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                <span>{course._count.enrollments} students</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                <span>{course.lessons.length} lessons</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 text-yellow-500" />
                <span>{avgRating.toFixed(1)} rating</span>
              </div>
            </div>
          </div>

          {/* Instructor Card */}
          <Card>
            <CardHeader>
              <CardTitle>Instructor</CardTitle>
            </CardHeader>
            <CardContent className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
                {course.instructor.image ? (
                  <img
                    src={course.instructor.image}
                    alt={course.instructor.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-2xl font-bold">
                    {course.instructor.name[0]}
                  </span>
                )}
              </div>
              <div>
                <p className="font-semibold text-lg">
                  {course.instructor.name}
                </p>
                <p className="text-sm text-muted-foreground">
                  {course.instructor.bio || "Expert Instructor"}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Curriculum */}
          <Card>
            <CardHeader>
              <CardTitle>Curriculum</CardTitle>
              <CardDescription>
                {course.lessons.length} lessons •{" "}
                {Math.floor(totalDuration / 60)}h {totalDuration % 60}m total
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {course.lessons.map((lesson, index) => (
                  <div
                    key={lesson.id}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <PlayCircle className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">
                          {index + 1}. {lesson.title}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {lesson.duration} minutes
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar: Thumbnail + Actions */}
        <div className="space-y-6">
          {/* Thumbnail */}
          <Card>
            <CardContent className="p-0">
              {course.thumbnail ? (
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="w-full rounded-t-lg object-cover aspect-video"
                />
              ) : (
                <div className="bg-gray-200 border-2 border-dashed rounded-t-lg w-full aspect-video flex items-center justify-center">
                  <BookOpen className="h-20 w-20 text-gray-400" />
                </div>
              )}
            </CardContent>
          </Card>

          {/* Enroll Card */}
          <Card>
            <CardHeader>
              <div className="text-3xl font-bold">
                ${course.price.toFixed(2)}
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {course.price > 0 ? (
                <BuyCourseButton courseId={course.id} price={course.price} />                            
              ) : (
                <Button size="lg" className="w-full" asChild>
                  <Link href={`/learn/${courseId}`}>Start Learning Free</Link>
                </Button>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
