// app/api/courses/[courseId]/lessons/route.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { lessonSchema, validateRequest, LessonInput } from "@/lib/validation";
import logger from "@/lib/logger";
import { z } from "zod";

// ── GET: Fetch all lessons for a course ──────────────────────────────────────
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ courseId: string }> }
) {
  try {
    const session = await getServerSession(authOptions);

    // Await params (required in Next.js 15+ / 16)
    const { courseId } = await params;

    if (!courseId) {
      return NextResponse.json({ error: "Course ID is required" }, { status: 400 });
    }

    const course = await prisma.course.findUnique({
      where: { id: courseId },
      select: { id: true, published: true, instructorId: true },
    });

    if (!course) {
      return NextResponse.json({ error: "Course not found" }, { status: 404 });
    }

    // Only show unpublished lessons to owner or admin
    const canViewUnpublished =
      session?.user?.id &&
      (session.user.role === "ADMIN" || session.user.id === course.instructorId);

    const whereClause: any = { courseId };
    if (!canViewUnpublished) {
      whereClause.published = true;
    }

    const lessons = await prisma.lesson.findMany({
      where: whereClause,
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
        createdAt: true,
        updatedAt: true,
      },
    });

    return NextResponse.json(lessons);
  } catch (error: any) {
    logger.error("Failed to fetch lessons:", error);
    return NextResponse.json({ error: "Failed to fetch lessons" }, { status: 500 });
  }
}

// ── POST: Create a new lesson (Instructor only) ──────────────────────────────
const createLessonSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  description: z.string().optional(),
  order: z.number().int().min(1).optional(),
  // Add more fields if needed (videoUrl, duration, etc.)
});

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ courseId: string }> }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id || session.user.role !== "INSTRUCTOR") {
      return NextResponse.json({ error: "Instructor role required" }, { status: 403 });
    }

    const { courseId } = await params;

    if (!courseId) {
      return NextResponse.json({ error: "Course ID is required" }, { status: 400 });
    }

    // Verify ownership
    const course = await prisma.course.findUnique({
      where: { id: courseId },
      select: { instructorId: true },
    });

    if (!course || course.instructorId !== session.user.id) {
      return NextResponse.json(
        { error: "Course not found or not owned by you" },
        { status: 403 }
      );
    }

    const body = await request.json();
    const validated = createLessonSchema.parse(body);

    // Get next order if not provided
    const lastLesson = await prisma.lesson.findFirst({
      where: { courseId },
      orderBy: { order: "desc" },
      select: { order: true },
    });

    const nextOrder = validated.order ?? (lastLesson?.order || 0) + 1;

    const lesson = await prisma.lesson.create({
      data: {
        title: validated.title,
        description: validated.description ?? null,
        order: nextOrder,
        courseId,
        published: false, // start as draft
        // Add other optional fields if you expand the schema later
      },
      select: {
        id: true,
        title: true,
        description: true,
        order: true,
        published: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    logger.info(`Lesson created: ${lesson.id} in course ${courseId} by user ${session.user.id}`);

    return NextResponse.json(
      {
        success: true,
        data: lesson,
        message: "Lesson created successfully",
      },
      { status: 201 }
    );
  } catch (error: any) {
    logger.error("Lesson creation error:", error);

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Validation failed", details: error.issues },
        { status: 400 }
      );
    }

    return NextResponse.json({ error: "Failed to create lesson" }, { status: 500 });
  }
}