// app/(dashboard)/student/page.tsx
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { BookOpen, Clock, Trophy, TrendingUp } from "lucide-react";
import Link from "next/link";
import DashboardLayout from "@/components/layout/dashboard-layout"; // ← correct import

export default async function StudentDashboard() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect("/login");
  }

  if (session.user.role !== "STUDENT") {
    redirect("/");
  }

  const [enrolledCourses, recommendedCourses] = await Promise.all([
    prisma.enrollment.findMany({
      where: { userId: session.user.id },
      include: {
        course: {
          include: {
            instructor: { select: { name: true } },
            _count: { select: { lessons: true } },
          },
        },
      },
      orderBy: { enrolledAt: "desc" },
    }),

    prisma.course.findMany({
      where: { published: true },
      include: {
        instructor: { select: { name: true } },
        _count: { select: { enrollments: true, lessons: true } },
      },
      orderBy: { enrollments: { _count: "desc" } },
      take: 6,
    }),
  ]);

  const totalCompleted = enrolledCourses.filter((e) => (e.progress ?? 0) === 100).length;
  const inProgress = enrolledCourses.filter((e) => {
    const prog = e.progress ?? 0;
    return prog > 0 && prog < 100;
  }).length;

  const averageProgress = enrolledCourses.length > 0
    ? enrolledCourses.reduce((acc, e) => acc + (e.progress ?? 0), 0) / enrolledCourses.length
    : 0;

  return (
    <DashboardLayout>
      <div className="container mx-auto px-4 py-8">
        {/* Welcome & Stats */}
        <div className="mb-10">
          <h1 className="text-3xl font-bold mb-2">
            Welcome back, {session.user.name?.split(" ")[0] || "Student"}! 👋
          </h1>
          <p className="text-muted-foreground">Here's your learning overview</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Enrolled Courses</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{enrolledCourses.length}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">In Progress</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{inProgress}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Completed</CardTitle>
              <Trophy className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalCompleted}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Average Progress</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{averageProgress.toFixed(0)}%</div>
            </CardContent>
          </Card>
        </div>

        {/* Enrolled Courses */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">My Courses</h2>

          {enrolledCourses.length === 0 ? (
            <Card>
              <CardContent className="text-center py-12">
                <BookOpen className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium mb-2">No courses yet</h3>
                <p className="text-muted-foreground mb-6">
                  Start exploring and enroll in your first course!
                </p>
                <Button asChild size="lg">
                  <Link href="/courses">Browse Courses</Link>
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {enrolledCourses.map((enrollment) => {
                const course = enrollment.course;
                const progress = enrollment.progress ?? 0;

                return (
                  <Link key={enrollment.id} href={`/learn/${course.id}`}>
                    <Card className="hover:shadow-lg transition-all cursor-pointer overflow-hidden h-full flex flex-col">
                      <div className="aspect-video relative bg-muted">
                        {course.thumbnail ? (
                          <img
                            src={course.thumbnail}
                            alt={course.title}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="flex items-center justify-center h-full">
                            <BookOpen className="h-12 w-12 text-muted-foreground" />
                          </div>
                        )}
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                          <Progress value={progress} className="h-2" />
                          <p className="text-xs text-white mt-1">{progress}% complete</p>
                        </div>
                      </div>

                      <CardHeader className="pb-2">
                        <CardTitle className="line-clamp-2 text-lg">{course.title}</CardTitle>
                        <CardDescription className="line-clamp-1">
                          {course.instructor?.name ?? "Unknown Instructor"}
                        </CardDescription>
                      </CardHeader>

                      <CardContent className="pt-0 flex-grow flex flex-col justify-between">
                        <div className="text-sm text-muted-foreground">
                          {course._count.lessons} lessons
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                );
              })}
            </div>
          )}
        </section>

        {/* Recommended Courses */}
        <section>
          <h2 className="text-2xl font-bold mb-6">Recommended for You</h2>

          {recommendedCourses.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">
              No recommendations available yet.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {recommendedCourses.map((course) => (
                <Link key={course.id} href={`/courses/${course.id}`}>
                  <Card className="hover:shadow-lg transition-all cursor-pointer overflow-hidden h-full flex flex-col">
                    <div className="aspect-video relative bg-muted">
                      {course.thumbnail ? (
                        <img
                          src={course.thumbnail}
                          alt={course.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="flex items-center justify-center h-full">
                          <BookOpen className="h-12 w-12 text-muted-foreground" />
                        </div>
                      )}
                    </div>

                    <CardHeader className="pb-2">
                      <CardTitle className="line-clamp-2 text-base">{course.title}</CardTitle>
                      <CardDescription className="line-clamp-1">
                        {course.instructor?.name ?? "Unknown Instructor"}
                      </CardDescription>
                    </CardHeader>

                    <CardContent className="pt-0 text-sm text-muted-foreground">
                      {course._count.enrollments} students • {course._count.lessons} lessons
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>
    </DashboardLayout>
  );
}