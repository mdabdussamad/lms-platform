// app/api/courses/[courseId]/lessons/[lessonId]/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";
import { authOptions } from "@/lib/auth";
import { lessonSchema, validateRequest, LessonInput } from "@/lib/validation";
import logger from "@/lib/logger";

// GET /api/courses/[courseId]/lessons/[lessonId] - Get single lesson
export async function GET(
  request: NextRequest,
  { params }: { params: { courseId: string; lessonId: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    const { courseId, lessonId } = params;

    // Check if course exists
    const course = await prisma.course.findUnique({
      where: { id: courseId },
      select: { id: true, published: true, instructorId: true },
    });

    if (!course) {
      return NextResponse.json(
        { error: "Course not found" },
        { status: 404 }
      );
    }

    // Check if user is enrolled or is instructor/admin
    let canAccess = false;
    
    if (session?.user?.id) {
      if (session.user.role === "ADMIN" || session.user.id === course.instructorId) {
        canAccess = true;
      } else if (session.user.role === "STUDENT") {
        const enrollment = await prisma.enrollment.findUnique({
          where: {
            userId_courseId: {
              userId: session.user.id,
              courseId,
            },
          },
        });
        canAccess = !!enrollment;
      }
    }

    if (!canAccess) {
      return NextResponse.json(
        { error: "Unauthorized to access this lesson" },
        { status: 403 }
      );
    }

    // Build where clause
    const whereClause: any = { id: lessonId, courseId };
    if (session?.user?.role !== "ADMIN" && session?.user?.id !== course.instructorId) {
      whereClause.published = true;
    }

    const lesson = await prisma.lesson.findUnique({
      where: whereClause,
      select: {
        id: true,
        title: true,
        description: true,
        content: true,
        videoUrl: true,
        duration: true,
        order: true,
        published: true,
        createdAt: true,
        updatedAt: true,
        course: {
          select: {
            id: true,
            title: true,
            instructor: {
              select: {
                id: true,
                name: true,
                image: true,
              },
            },
          },
        },
      },
    });

    if (!lesson) {
      return NextResponse.json(
        { error: "Lesson not found" },
        { status: 404 }
      );
    }

    // Get previous and next lessons for navigation
    const [previousLesson, nextLesson] = await Promise.all([
      prisma.lesson.findFirst({
        where: {
          courseId,
          order: { lt: lesson.order },
          published: session?.user?.role !== "ADMIN" && session?.user?.id !== course.instructorId ? true : undefined,
        },
        orderBy: { order: "desc" },
        select: { id: true, title: true, order: true },
      }),
      prisma.lesson.findFirst({
        where: {
          courseId,
          order: { gt: lesson.order },
          published: session?.user?.role !== "ADMIN" && session?.user?.id !== course.instructorId ? true : undefined,
        },
        orderBy: { order: "asc" },
        select: { id: true, title: true, order: true },
      }),
    ]);

    // Get user progress if student
    let userProgress = null;
    if (session?.user.role === "STUDENT") {
      userProgress = await prisma.progress.findUnique({
        where: {
          userId_lessonId: {
            userId: session.user.id,
            lessonId,
          },
        },
        select: {
          completed: true,
          watchedTime: true,
          lastWatched: true,
          notes: true,
        },
      });
    }

    return NextResponse.json({
      ...lesson,
      navigation: {
        previous: previousLesson,
        next: nextLesson,
      },
      userProgress,
    });
  } catch (error) {
    logger.error("Failed to fetch lesson:", error);
    return NextResponse.json(
      { error: "Failed to fetch lesson" },
      { status: 500 }
    );
  }
}

// PUT /api/courses/[courseId]/lessons/[lessonId] - Update lesson
export async function PUT(
  request: NextRequest,
  { params }: { params: { courseId: string; lessonId: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      );
    }

    if (session.user.role !== "INSTRUCTOR" && session.user.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Instructor or Admin role required" },
        { status: 403 }
      );
    }

    const { courseId, lessonId } = params;
    
    // Check course ownership
    const course = await prisma.course.findUnique({
      where: { id: courseId },
    });

    if (!course) {
      return NextResponse.json(
        { error: "Course not found" },
        { status: 404 }
      );
    }

    if (course.instructorId !== session.user.id && session.user.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Unauthorized to update lessons in this course" },
        { status: 403 }
      );
    }

    // Check if lesson exists
    const existingLesson = await prisma.lesson.findUnique({
      where: { id: lessonId, courseId },
    });

    if (!existingLesson) {
      return NextResponse.json(
        { error: "Lesson not found" },
        { status: 404 }
      );
    }

    const body = await request.json();
    const validatedData = await validateRequest<LessonInput>(lessonSchema, body);

    // Update lesson
    const updatedLesson = await prisma.lesson.update({
      where: { id: lessonId },
      data: validatedData,
      select: {
        id: true,
        title: true,
        description: true,
        duration: true,
        order: true,
        published: true,
        videoUrl: true,
        content: true,
        updatedAt: true,
      },
    });

    // Update course total duration if duration changed
    if (validatedData.duration !== undefined && validatedData.duration !== existingLesson.duration) {
      const totalDuration = await prisma.lesson.aggregate({
        where: { courseId },
        _sum: { duration: true },
      });

      await prisma.course.update({
        where: { id: courseId },
        data: { totalDuration: totalDuration._sum.duration || 0 },
      });
    }

    logger.info(`Lesson updated: ${lessonId} by ${session.user.id}`);

    return NextResponse.json({
      success: true,
      data: updatedLesson,
      message: "Lesson updated successfully",
    });
  } catch (error: any) {
    logger.error("Lesson update error:", error);
    
    if (error.message?.startsWith("Validation failed:")) {
      return NextResponse.json(
        { error: error.message },
        { status: 400 }
      );
    }
    
    return NextResponse.json(
      { error: "Failed to update lesson" },
      { status: 500 }
    );
  }
}

// DELETE /api/courses/[courseId]/lessons/[lessonId] - Delete lesson
export async function DELETE(
  request: NextRequest,
  { params }: { params: { courseId: string; lessonId: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      );
    }

    if (session.user.role !== "INSTRUCTOR" && session.user.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Instructor or Admin role required" },
        { status: 403 }
      );
    }

    const { courseId, lessonId } = params;
    
    // Check course ownership
    const course = await prisma.course.findUnique({
      where: { id: courseId },
    });

    if (!course) {
      return NextResponse.json(
        { error: "Course not found" },
        { status: 404 }
      );
    }

    if (course.instructorId !== session.user.id && session.user.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Unauthorized to delete lessons from this course" },
        { status: 403 }
      );
    }

    // Check if lesson exists
    const existingLesson = await prisma.lesson.findUnique({
      where: { id: lessonId, courseId },
    });

    if (!existingLesson) {
      return NextResponse.json(
        { error: "Lesson not found" },
        { status: 404 }
      );
    }

    // Delete lesson
    await prisma.lesson.delete({
      where: { id: lessonId },
    });

    // Reorder remaining lessons
    const remainingLessons = await prisma.lesson.findMany({
      where: { courseId },
      orderBy: { order: "asc" },
    });

    // Update orders sequentially
    for (let i = 0; i < remainingLessons.length; i++) {
      await prisma.lesson.update({
        where: { id: remainingLessons[i].id },
        data: { order: i + 1 },
      });
    }

    // Update course total duration
    const totalDuration = await prisma.lesson.aggregate({
      where: { courseId },
      _sum: { duration: true },
    });

    await prisma.course.update({
      where: { id: courseId },
      data: { totalDuration: totalDuration._sum.duration || 0 },
    });

    logger.info(`Lesson deleted: ${lessonId} by ${session.user.id}`);

    return NextResponse.json({
      success: true,
      message: "Lesson deleted successfully",
    });
  } catch (error) {
    logger.error("Lesson deletion error:", error);
    return NextResponse.json(
      { error: "Failed to delete lesson" },
      { status: 500 }
    );
  }
}