// app/api/instructor/analytics/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";
import { authOptions } from "@/lib/auth";

// GET /api/instructor/analytics - Get instructor analytics
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session || session.user.role !== "INSTRUCTOR") {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const timeframe = searchParams.get("timeframe") || "month"; // day, week, month, year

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

    // Get overall stats
    const [totalStats, enrollmentTrends, topCourses, recentEnrollments] = await Promise.all([
      // Total stats
      prisma.course.aggregate({
        where: {
          instructorId: session.user.id,
        },
        _count: { id: true },
        _sum: { price: true },
      }),

      // Enrollment trends
      prisma.enrollment.groupBy({
        by: ['enrolledAt'],
        where: {
          course: {
            instructorId: session.user.id,
          },
          enrolledAt: {
            gte: startDate,
          },
        },
        _count: true,
        orderBy: {
          enrolledAt: 'asc',
        },
      }),

      // Top courses
      prisma.course.findMany({
        where: {
          instructorId: session.user.id,
        },
        include: {
          _count: {
            select: { enrollments: true },
          },
        },
        orderBy: {
          enrollments: {
            _count: 'desc',
          },
        },
        take: 5,
      }),

      // Recent enrollments
      prisma.enrollment.findMany({
        where: {
          course: {
            instructorId: session.user.id,
          },
        },
        include: {
          course: {
            select: {
              title: true,
            },
          },
          user: {
            select: {
              name: true,
              email: true,
            },
          },
        },
        orderBy: {
          enrolledAt: 'desc',
        },
        take: 10,
      }),
    ]);

    // Calculate revenue from enrollments (this should use actual payment data)
    const totalEnrollments = await prisma.enrollment.count({
      where: {
        course: {
          instructorId: session.user.id,
        },
      },
    });

    const totalRevenue = totalStats._sum.price || 0;

    return NextResponse.json({
      overview: {
        totalCourses: totalStats._count.id,
        totalEnrollments,
        totalRevenue,
        avgCourseRating: 0, // Add when reviews are implemented
      },
      trends: {
        enrollments: enrollmentTrends.map(trend => ({
          date: trend.enrolledAt,
          count: trend._count,
        })),
      },
      topCourses: topCourses.map(course => ({
        id: course.id,
        title: course.title,
        enrollments: course._count.enrollments,
        revenue: course.price * course._count.enrollments,
      })),
      recentEnrollments,
    });
  } catch (error) {
    console.error("Analytics error:", error);
    return NextResponse.json(
      { error: "Failed to fetch analytics" },
      { status: 500 }
    );
  }
}