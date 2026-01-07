// app/api/courses/[courseId]/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";
import { authOptions } from "@/lib/auth";
import { lessonSchema, validateRequest, LessonInput } from "@/lib/validation";
import logger from "@/lib/logger";

// GET /api/courses/[courseId]/lessons - Get all lessons for a course
export async function GET(
  request: NextRequest,
  { params }: { params: { courseId: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    const courseId = params.courseId;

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

    // Determine if user can see unpublished lessons
    const canViewUnpublished = session?.user?.id && 
      (session.user.role === "ADMIN" || session.user.id === course.instructorId);

    // Build where clause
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
      },
    });

    return NextResponse.json(lessons);
  } catch (error) {
    logger.error("Failed to fetch lessons:", error);
    return NextResponse.json(
      { error: "Failed to fetch lessons" },
      { status: 500 }
    );
  }
}

// POST /api/courses/[courseId]/lessons - Create new lesson
export async function POST(
  request: NextRequest,
  { params }: { params: { courseId: string } }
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

    const courseId = params.courseId;
    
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
        { error: "Unauthorized to add lessons to this course" },
        { status: 403 }
      );
    }

    const body = await request.json();
    const validatedData = await validateRequest<LessonInput>(lessonSchema, body);

    // Get current max order
    const lastLesson = await prisma.lesson.findFirst({
      where: { courseId },
      orderBy: { order: "desc" },
      select: { order: true },
    });

    const nextOrder = (lastLesson?.order || 0) + 1;

    // Create lesson
    const lesson = await prisma.lesson.create({
      data: {
        ...validatedData,
        courseId,
        order: nextOrder,
        published: validatedData.published || false,
      },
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
      },
    });

    // Update course total duration
    const totalDuration = await prisma.lesson.aggregate({
      where: { courseId },
      _sum: { duration: true },
    });

    await prisma.course.update({
      where: { id: courseId },
      data: { totalDuration: totalDuration._sum.duration || 0 },
    });

    logger.info(`Lesson created: ${lesson.id} for course ${courseId} by ${session.user.id}`);

    return NextResponse.json({
      success: true,
      data: lesson,
      message: "Lesson created successfully",
    }, { status: 201 });
  } catch (error: any) {
    logger.error("Lesson creation error:", error);
    
    if (error.message?.startsWith("Validation failed:")) {
      return NextResponse.json(
        { error: error.message },
        { status: 400 }
      );
    }
    
    return NextResponse.json(
      { error: "Failed to create lesson" },
      { status: 500 }
    );
  }
}

