// app/api/courses/detail/[courseId]/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";
import { authOptions } from "@/lib/auth";
import logger from "@/lib/logger";

// GET: Public-facing course detail page (used on /courses/[slug] or similar)
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ courseId: string }> }, // ← Correct type for Next.js 15+
) {
  try {
    const session = await getServerSession(authOptions);

    // Await the params safely
    const { courseId } = await params;

    if (!courseId) {
      return NextResponse.json({ error: "Course ID is required" }, { status: 400 });
    }

    // First: Check if course exists and get ownership info
    const courseCheck = await prisma.course.findUnique({
      where: { id: courseId },
      select: {
        id: true,
        published: true,
        instructorId: true,
        price: true,
        thumbnail: true,
        title: true,
      },
    });

    if (!courseCheck) {
      return NextResponse.json({ error: "Course not found" }, { status: 404 });
    }

    // Determine access rights
    const userId = session?.user?.id;
    const userRole = session?.user?.role;

    const isAdmin = userRole === "ADMIN";
    const isInstructor = userRole === "INSTRUCTOR" && userId === courseCheck.instructorId;
    const canViewUnpublished = isAdmin || isInstructor;

    // If course is not published and user can't view unpublished → 404 (not leaked)
    if (!courseCheck.published && !canViewUnpublished) {
      return NextResponse.json({ error: "Course not found" }, { status: 404 });
    }

    // Fetch full course details
    const course = await prisma.course.findUnique({
      where: { id: courseId },
      include: {
        instructor: {
          select: {
            id: true,
            name: true,
            image: true,
            bio: true,
          },
        },
        lessons: {
          where: {
            published: canViewUnpublished ? undefined : true,
          },
          orderBy: { order: "asc" },
          select: {
            id: true,
            title: true,
            description: true,
            duration: true,
            order: true,
            published: true,
            videoUrl: true,
            content: true,
          },
        },
        _count: {
          select: {
            enrollments: true,
            reviews: true,
          },
        },
      },
    });

    if (!course) {
      return NextResponse.json({ error: "Course not found" }, { status: 404 });
    }

    // Calculate lesson count manually
    const lessonCount = course.lessons.length;

    // Check if current user is enrolled (for "Continue Learning" button, etc.)
    let isEnrolled = false;
    let userProgress = null;

    if (userRole === "STUDENT" && userId) {
      const enrollment = await prisma.enrollment.findUnique({
        where: {
          userId_courseId: {
            userId,
            courseId,
          },
        },
        select: {
          progress: true,
          completedLessons: true,
          enrolledAt: true,
          lastAccessedAt: true,
        },
      });

      isEnrolled = !!enrollment;
      userProgress = enrollment;
    }

    // Determine if user can enroll (free course, published, not already enrolled)
    const canEnroll =
      userRole === "STUDENT" && courseCheck.published && courseCheck.price === 0 && !isEnrolled;

    return NextResponse.json({
      ...course,
      _count: {
        ...course._count,
        lessons: lessonCount,
      },
      isEnrolled,
      userProgress,
      canEnroll,
    });
  } catch (error: any) {
    logger.error("Error fetching course detail:", error);
    return NextResponse.json({ error: "Failed to load course details" }, { status: 500 });
  }
}
