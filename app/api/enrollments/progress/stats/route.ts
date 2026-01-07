// app/api/enrollments/progress/stats/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";
import { authOptions } from "@/lib/auth";

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const [
      totalEnrollments,
      completedCourses,
      recentActivity,
      dailyProgress,
    ] = await Promise.all([
      // Total enrollments
      prisma.enrollment.count({
        where: { userId: session.user.id },
      }),

      // Completed courses (progress = 100%)
      prisma.enrollment.count({
        where: {
          userId: session.user.id,
          progress: 100,
        },
      }),

      // Recent activity (last 30 days)
      prisma.enrollment.findMany({
        where: {
          userId: session.user.id,
          updatedAt: {
            gte: thirtyDaysAgo,
          },
        },
        include: {
          course: {
            select: {
              title: true,
              instructor: {
                select: { name: true },
              },
            },
          },
        },
        orderBy: {
          updatedAt: 'desc',
        },
        take: 10,
      }),

      // Daily progress for streak calculation
      prisma.enrollment.groupBy({
        by: ['updatedAt'],
        where: {
          userId: session.user.id,
          updatedAt: {
            gte: thirtyDaysAgo,
          },
          progress: {
            gt: 0,
          },
        },
        _count: true,
      }),
    ]);

    // Calculate current streak
    let streak = 0;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 0; i < 30; i++) {
      const checkDate = new Date(today);
      checkDate.setDate(checkDate.getDate() - i);
      
      const hadActivity = dailyProgress.some(progress => {
        const progressDate = new Date(progress.updatedAt);
        progressDate.setHours(0, 0, 0, 0);
        return progressDate.getTime() === checkDate.getTime();
      });

      if (hadActivity) {
        streak++;
      } else {
        break;
      }
    }

    return NextResponse.json({
      totalEnrollments,
      completedCourses,
      recentActivity,
      streak,
      dailyProgress,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch progress stats" },
      { status: 500 }
    );
  }
}