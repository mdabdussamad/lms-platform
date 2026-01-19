// app/api/courses/[courseId]/lessons/[lessonId]/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";
import { authOptions } from "@/lib/auth";
import { lessonSchema, validateRequest, LessonInput } from "@/lib/validation";
import logger from "@/lib/logger";
import { z } from "zod";

// ── GET: Fetch single lesson with navigation & progress ───────────────────────
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ courseId: string; lessonId: string }> }
) {
  try {
    const session = await getServerSession(authOptions);

    const { courseId, lessonId } = await params;

    if (!courseId || !lessonId) {
      return NextResponse.json({ error: "Course ID and Lesson ID are required" }, { status: 400 });
    }

    const course = await prisma.course.findUnique({
      where: { id: courseId },
      select: { id: true, published: true, instructorId: true },
    });

    if (!course) {
      return NextResponse.json({ error: "Course not found" }, { status: 404 });
    }

    // Authorization: Admin, Instructor (owner), or Enrolled Student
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
      return NextResponse.json({ error: "Unauthorized to access this lesson" }, { status: 403 });
    }

    // Unpublished lessons visible only to owner/admin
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
              select: { id: true, name: true, image: true },
            },
          },
        },
      },
    });

    if (!lesson) {
      return NextResponse.json({ error: "Lesson not found" }, { status: 404 });
    }

    // Navigation: previous/next lessons
    const [previousLesson, nextLesson] = await Promise.all([
      prisma.lesson.findFirst({
        where: {
          courseId,
          order: { lt: lesson.order },
          published:
            session?.user?.role !== "ADMIN" && session?.user?.id !== course.instructorId
              ? true
              : undefined,
        },
        orderBy: { order: "desc" },
        select: { id: true, title: true, order: true },
      }),
      prisma.lesson.findFirst({
        where: {
          courseId,
          order: { gt: lesson.order },
          published:
            session?.user?.role !== "ADMIN" && session?.user?.id !== course.instructorId
              ? true
              : undefined,
        },
        orderBy: { order: "asc" },
        select: { id: true, title: true, order: true },
      }),
    ]);

    // Student progress
    let userProgress = null;
    if (session?.user?.role === "STUDENT") {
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
      navigation: { previous: previousLesson, next: nextLesson },
      userProgress,
    });
  } catch (error: any) {
    logger.error("Failed to fetch lesson:", error);
    return NextResponse.json({ error: "Failed to fetch lesson" }, { status: 500 });
  }
}

// ── PUT: Update lesson (Instructor/Admin only) ───────────────────────────────
const updateLessonSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters").optional(),
  description: z.string().optional().nullable(),
  videoUrl: z.string().url("Invalid video URL").optional().nullable(),
  duration: z.number().int().min(0).optional(),
  published: z.boolean().optional(),
  // Add more fields if needed
});

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ courseId: string; lessonId: string }> }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id || (session.user.role !== "INSTRUCTOR" && session.user.role !== "ADMIN")) {
      return NextResponse.json({ error: "Instructor or Admin role required" }, { status: 403 });
    }

    const { courseId, lessonId } = await params;

    if (!courseId || !lessonId) {
      return NextResponse.json({ error: "Invalid IDs" }, { status: 400 });
    }

    // Verify course ownership
    const course = await prisma.course.findUnique({
      where: { id: courseId },
      select: { id: true, instructorId: true },
    });

    if (!course) {
      return NextResponse.json({ error: "Course not found" }, { status: 404 });
    }

    if (course.instructorId !== session.user.id && session.user.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Unauthorized to update lessons in this course" },
        { status: 403 }
      );
    }

    // Verify lesson exists in course
    const existingLesson = await prisma.lesson.findUnique({
      where: { id: lessonId },
      select: { courseId: true, duration: true },
    });

    if (!existingLesson || existingLesson.courseId !== courseId) {
      return NextResponse.json({ error: "Lesson not found in this course" }, { status: 404 });
    }

    const body = await request.json();
    const validatedData = updateLessonSchema.parse(body);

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

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Validation failed", details: error.issues },
        { status: 400 }
      );
    }

    return NextResponse.json({ error: "Failed to update lesson" }, { status: 500 });
  }
}

// ── DELETE: Remove lesson & reorder ────────────────────────────────────────
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ courseId: string; lessonId: string }> }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id || (session.user.role !== "INSTRUCTOR" && session.user.role !== "ADMIN")) {
      return NextResponse.json({ error: "Instructor or Admin role required" }, { status: 403 });
    }

    const { courseId, lessonId } = await params;

    if (!courseId || !lessonId) {
      return NextResponse.json({ error: "Invalid IDs" }, { status: 400 });
    }

    // Verify ownership
    const course = await prisma.course.findUnique({
      where: { id: courseId },
      select: { id: true, instructorId: true },
    });

    if (!course) {
      return NextResponse.json({ error: "Course not found" }, { status: 404 });
    }

    if (course.instructorId !== session.user.id && session.user.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Unauthorized to delete lessons from this course" },
        { status: 403 }
      );
    }

    // Verify lesson exists
    const existingLesson = await prisma.lesson.findUnique({
      where: { id: lessonId, courseId },
    });

    if (!existingLesson) {
      return NextResponse.json({ error: "Lesson not found" }, { status: 404 });
    }

    // Delete lesson
    await prisma.lesson.delete({ where: { id: lessonId } });

    // Reorder remaining lessons
    const remainingLessons = await prisma.lesson.findMany({
      where: { courseId },
      orderBy: { order: "asc" },
      select: { id: true },
    });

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
      message: "Lesson deleted and remaining lessons reordered",
    });
  } catch (error: any) {
    logger.error("Lesson deletion error:", error);
    return NextResponse.json({ error: "Failed to delete lesson" }, { status: 500 });
  }
}