// app/api/courses/[courseId]/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";
import { authOptions } from "@/lib/auth";
import logger from "@/lib/logger";

// GET: Fetch detailed course information by ID
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ courseId: string }> },
) {
  try {
    const session = await getServerSession(authOptions);

    const userId = session?.user?.id;
    const userRole = session?.user?.role;

    // Await dynamic params (Next.js 15+ requirement)
    const { courseId } = await params;

    if (!courseId) {
      return NextResponse.json({ error: "Course ID is required" }, { status: 400 });
    }

    // Determine if user can view unpublished content
    const isAdmin = userRole === "ADMIN";
    const isInstructor = userRole === "INSTRUCTOR";

    let instructorId: string | null = null;
    if (isInstructor || isAdmin) {
      const courseCheck = await prisma.course.findUnique({
        where: { id: courseId },
        select: { instructorId: true, published: true },
      });

      if (!courseCheck) {
        return NextResponse.json({ error: "Course not found" }, { status: 404 });
      }

      instructorId = courseCheck.instructorId;
    }

    const canViewUnpublished = isAdmin || (isInstructor && instructorId === userId);

    // Fetch course with relations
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

    // Access control for students: must be published OR enrolled
    if (userRole === "STUDENT" && !course.published) {
      if (!userId) {
        return NextResponse.json({ error: "Authentication required" }, { status: 401 });
      }

      const enrollment = await prisma.enrollment.findUnique({
        where: {
          userId_courseId: {
            userId,
            courseId,
          },
        },
      });

      if (!enrollment) {
        return NextResponse.json(
          { error: "You are not enrolled in this course" },
          { status: 403 },
        );
      }
    }

    // Calculate lesson count manually (Prisma doesn't support _count.lessons directly)
    const lessonCount = course.lessons.length;

    // Get student progress if enrolled
    let userProgress = null;
    if (userRole === "STUDENT" && userId) {
      userProgress = await prisma.enrollment.findUnique({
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
    }

    // Determine if student can enroll (free + published + not already enrolled)
    const canEnroll =
      userRole === "STUDENT" &&
      course.published &&
      course.price === 0 &&
      !userProgress;

    return NextResponse.json({
      ...course,
      _count: {
        ...course._count,
        lessons: lessonCount,
      },
      userProgress,
      canEnroll,
    });
  } catch (error: any) {
    logger.error("Failed to fetch course details:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

// PUT: Update course (Instructor or Admin only)
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ courseId: string }> },
) {
  try {
    const session = await getServerSession(authOptions);
    if (
      !session?.user?.id ||
      (session.user.role !== "INSTRUCTOR" && session.user.role !== "ADMIN")
    ) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { courseId } = await params;
    if (!courseId) {
      return NextResponse.json({ error: "Course ID required" }, { status: 400 });
    }

    const existingCourse = await prisma.course.findUnique({
      where: { id: courseId },
      select: { instructorId: true },
    });

    if (!existingCourse) {
      return NextResponse.json({ error: "Course not found" }, { status: 404 });
    }

    if (existingCourse.instructorId !== session.user.id && session.user.role !== "ADMIN") {
      return NextResponse.json({ error: "Not authorized to edit this course" }, { status: 403 });
    }

    const body = await request.json();
    const {
      title,
      description,
      price,
      category,
      thumbnail,
      level,
      language,
      published,
      featured,
      prerequisites,
      objectives,
    } = body;

    const updatedCourse = await prisma.course.update({
      where: { id: courseId },
      data: {
        title,
        description,
        price,
        category,
        thumbnail,
        level,
        language,
        published,
        featured,
        prerequisites,
        objectives,
      },
      include: {
        instructor: {
          select: { id: true, name: true, image: true },
        },
      },
    });

    logger.info(`Course ${courseId} updated by user ${session.user.id}`);

    return NextResponse.json({
      success: true,
      data: updatedCourse,
      message: "Course updated successfully",
    });
  } catch (error: any) {
    logger.error("Course update error:", error);
    return NextResponse.json({ error: "Failed to update course" }, { status: 500 });
  }
}

// DELETE: Delete course (Instructor owner or Admin only)
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ courseId: string }> },
) {
  try {
    const session = await getServerSession(authOptions);
    if (
      !session?.user?.id ||
      (session.user.role !== "INSTRUCTOR" && session.user.role !== "ADMIN")
    ) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { courseId } = await params;
    if (!courseId) {
      return NextResponse.json({ error: "Course ID required" }, { status: 400 });
    }

    const course = await prisma.course.findUnique({
      where: { id: courseId },
      select: { instructorId: true },
    });

    if (!course) {
      return NextResponse.json({ error: "Course not found" }, { status: 404 });
    }

    if (course.instructorId !== session.user.id && session.user.role !== "ADMIN") {
      return NextResponse.json({ error: "Not authorized to delete this course" }, { status: 403 });
    }

    await prisma.course.delete({
      where: { id: courseId },
    });

    logger.info(`Course ${courseId} deleted by user ${session.user.id}`);

    return NextResponse.json({
      success: true,
      message: "Course deleted successfully",
    });
  } catch (error: any) {
    logger.error("Course deletion error:", error);
    return NextResponse.json({ error: "Failed to delete course" }, { status: 500 });
  }
}