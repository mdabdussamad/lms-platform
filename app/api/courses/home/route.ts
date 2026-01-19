// app/api/courses/home/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import logger from "@/lib/logger";

export async function GET() {
  try {
    const [featuredCourses, popularFreeCourses, topCategories] = await Promise.all([
      // 1. Featured Courses (highlighted by admin/instructor)
      prisma.course.findMany({
        where: {
          published: true,
          featured: true,
        },
        include: {
          instructor: {
            select: {
              id: true,
              name: true,
              image: true,
            },
          },
          _count: {
            select: {
              enrollments: true,
              lessons: true,
            },
          },
        },
        orderBy: {
          createdAt: "desc",
        },
        take: 8, // Slightly more than needed for flexibility
      }),

      // 2. Most Popular Free Courses
      prisma.course.findMany({
        where: {
          published: true,
          price: 0,
        },
        include: {
          instructor: {
            select: {
              id: true,
              name: true,
              image: true,
            },
          },
          _count: {
            select: {
              enrollments: true,
              lessons: true,
            },
          },
        },
        orderBy: {
          enrollments: {
            _count: "desc",
          },
        },
        take: 8,
      }),

      // 3. Top Categories by enrollment (for category cards)
      prisma.course.groupBy({
        by: ["category"],
        where: {
          published: true,
        },
        _count: {
          _all: true,
        },
        _sum: {
          enrolledStudents: true,
        },
        orderBy: {
          _sum: {
            enrolledStudents: "desc",
          },
        },
        take: 6,
      }),
    ]);

    // Transform category data for frontend
    const categories = topCategories.map((cat) => ({
      name: cat.category,
      courseCount: cat._count._all,
      totalEnrollments: cat._sum.enrolledStudents || 0,
    }));

    return NextResponse.json(
      {
        success: true,
        data: {
          featured: featuredCourses,
          free: popularFreeCourses,
          categories,
        },
      },
      { status: 200 },
    );
  } catch (error: any) {
    logger.error("Failed to load home page courses:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to load courses. Please try again later.",
      },
      { status: 500 },
    );
  }
}

// Optional: Add caching headers for better performance
export const dynamic = "force-dynamic"; // Remove if you want static generation
export const revalidate = 60; // Revalidate every 60 seconds (good for ISR)
