// app/api/admin/stats/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";
import { authOptions } from "@/lib/auth";

// GET /api/admin/stats - Get platform analytics
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const timeframe = searchParams.get("timeframe") || "month";

    const now = new Date();
    let startDate = new Date();

    switch (timeframe) {
      case "day":
        startDate.setDate(now.getDate() - 1);
        break;
      case "week":
        startDate.setDate(now.getDate() - 7);
        break;
      case "month":
        startDate.setMonth(now.getMonth() - 1);
        break;
      case "year":
        startDate.setFullYear(now.getFullYear() - 1);
        break;
    }

    // Get all stats in parallel
    const [userStats, courseStats, enrollmentStats, revenueStats, growthStats, topInstructors] =
      await Promise.all([
        // User stats
        prisma.user.groupBy({
          by: ["role"],
          _count: true,
        }),

        // Course stats
        prisma.course.groupBy({
          by: ["published"],
          _count: true,
        }),

        // Enrollment trends
        prisma.enrollment.groupBy({
          by: ["enrolledAt"],
          where: {
            enrolledAt: {
              gte: startDate,
            },
          },
          _count: true,
          orderBy: {
            enrolledAt: "asc",
          },
        }),

        // Revenue stats (simplified - should use actual payment data)
        prisma.course.aggregate({
          _sum: { price: true },
        }),

        // Growth stats (new users per period)
        prisma.user.groupBy({
          by: ["createdAt"],
          where: {
            createdAt: {
              gte: startDate,
            },
          },
          _count: true,
          orderBy: {
            createdAt: "asc",
          },
        }),

        // Top instructors by enrollments
        prisma.user.findMany({
          where: {
            role: "INSTRUCTOR",
          },
          include: {
            courses: {
              include: {
                _count: {
                  select: { enrollments: true },
                },
              },
            },
          },
          take: 5,
        }),
      ]);

    // Calculate totals
    const totalUsers = userStats.reduce((sum, stat) => sum + stat._count, 0);
    const totalCourses = courseStats.reduce((sum, stat) => sum + stat._count, 0);
    const publishedCourses = courseStats.find((stat) => stat.published)?._count || 0;
    const totalEnrollments = enrollmentStats.reduce((sum, stat) => sum + stat._count, 0);
    const totalRevenue = revenueStats._sum.price || 0;

    // Format growth data
    const userGrowth = growthStats.map((stat) => ({
      date: stat.createdAt,
      newUsers: stat._count,
    }));

    // Format top instructors
    const formattedTopInstructors = topInstructors
      .map((instructor) => {
        const totalEnrollments = instructor.courses.reduce(
          (sum, course) => sum + course._count.enrollments,
          0,
        );
        const totalRevenue = instructor.courses.reduce(
          (sum, course) => sum + course.price * course._count.enrollments,
          0,
        );

        return {
          id: instructor.id,
          name: instructor.name,
          email: instructor.email,
          totalCourses: instructor.courses.length,
          totalEnrollments,
          totalRevenue,
        };
      })
      .sort((a, b) => b.totalEnrollments - a.totalEnrollments);

    return NextResponse.json({
      overview: {
        totalUsers,
        totalCourses,
        publishedCourses,
        totalEnrollments,
        totalRevenue,
        completionRate: 0, // Would need to calculate from enrollment progress
      },
      userDistribution: userStats.reduce(
        (acc, stat) => ({
          ...acc,
          [stat.role.toLowerCase()]: stat._count,
        }),
        {},
      ),
      trends: {
        enrollments: enrollmentStats.map((stat) => ({
          date: stat.enrolledAt,
          count: stat._count,
        })),
        userGrowth,
      },
      topInstructors: formattedTopInstructors,
      recentActivity: {
        newUsers: userGrowth.slice(-5), // Last 5 periods
        newEnrollments: enrollmentStats.slice(-5),
      },
    });
  } catch (error) {
    console.error("Stats error:", error);
    return NextResponse.json({ error: "Failed to fetch stats" }, { status: 500 });
  }
}
