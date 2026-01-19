// app/courses/[courseId]/page.tsx
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Clock, Users, Star, PlayCircle } from "lucide-react";
import Link from "next/link";
import BuyCourseButton from "@/components/courses/BuyCourseButton";
import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import ChatRoom from "@/components/chat/ChatRoom";

export async function generateMetadata({ params }: { params: Promise<{ courseId: string }> }) {
  const resolvedParams = await params;
  // const courseId = resolvedParams.courseId;
  const {courseId} = resolvedParams;

  if (!courseId) {
    return { title: "Course Not Found | LearnHub LMS" };
  }

  const course = await prisma.course.findFirst({
    where: { id: courseId },
    select: { title: true, description: true, thumbnail: true },
  });

  if (!course) {
    return { title: "Course Not Found | LearnHub LMS" };
  }

  return {
    title: `${course.title} | LearnHub LMS`,
    description: course.description || "Explore this course on LearnHub LMS.",
    openGraph: {
      title: course.title,
      description: course.description,
      images: course.thumbnail ? [course.thumbnail] : ["/og-default.jpg"],
    },
  };
}

export default async function CourseDetailPage({ params }: { params: Promise<{ courseId: string }> }) {
  const resolvedParams = await params;
  // const courseId = resolvedParams.courseId;
  const {courseId} = resolvedParams;

  if (!courseId) notFound();

  const course = await prisma.course.findFirst({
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

  if (!course || !course.published) notFound();

  const totalDuration = course.lessons.reduce((acc, l) => acc + (l.duration || 0), 0);
  const avgRating = course.averageRating || 4.8;

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          <div>
            <Badge className="mb-4">{course.category}</Badge>
            <h1 className="text-4xl font-bold mb-4">{course.title}</h1>
            <p className="text-xl text-muted-foreground mb-6">{course.description}</p>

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

          <Card>
            <CardHeader><CardTitle>Instructor</CardTitle></CardHeader>
            <CardContent className="flex items-center gap-4">
              <Avatar className="h-16 w-16">
                {course.instructor?.image ? (
                  <AvatarImage src={course.instructor.image} alt={course.instructor.name || ""} />
                ) : (
                  <AvatarFallback>{course.instructor?.name?.[0] ?? "?"}</AvatarFallback>
                )}
              </Avatar>
              <div>
                <p className="font-semibold text-lg">{course.instructor?.name ?? "Unknown Instructor"}</p>
                <p className="text-sm text-muted-foreground">{course.instructor?.bio || "Expert Instructor"}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Curriculum</CardTitle>
              <CardDescription>
                {course.lessons.length} lessons • {Math.floor(totalDuration / 60)}h {totalDuration % 60}m total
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
                        <p className="font-medium">{index + 1}. {lesson.title}</p>
                        <p className="text-sm text-muted-foreground">{lesson.duration} minutes</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardContent className="p-0">
              {course.thumbnail ? (
                <Image
                  src={course.thumbnail}
                  alt={course.title}
                  width={800}
                  height={450}
                  className="w-full rounded-t-lg object-cover aspect-video"
                  priority
                />
              ) : (
                <div className="bg-gray-200 border-2 border-dashed rounded-t-lg w-full aspect-video flex items-center justify-center">
                  <BookOpen className="h-20 w-20 text-gray-400" />
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="text-3xl font-bold">
                {course.price === 0 ? "Free" : `$${course.price.toFixed(2)}`}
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

          {/* Chat Room - Optional: only show after enrollment or for public preview */}
          <ChatRoom courseId={course.id} />
        </div>
      </div>
    </div>
  );
}