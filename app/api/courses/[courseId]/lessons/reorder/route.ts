// app/api/courses/[courseId]/lessons/reorder/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";
import { authOptions } from "@/lib/auth";
import { z } from "zod";
import logger from "@/lib/logger";

const reorderSchema = z.object({
  lessonId: z.string(),
  newOrder: z.number().min(1),
});

export async function PUT(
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
        { error: "Unauthorized to reorder lessons in this course" },
        { status: 403 }
      );
    }

    const body = await request.json();
    const { lessonId, newOrder } = reorderSchema.parse(body);

    // Get all lessons in course
    const lessons = await prisma.lesson.findMany({
      where: { courseId },
      orderBy: { order: "asc" },
      select: { id: true, order: true },
    });

    // Find the lesson to reorder
    const lessonIndex = lessons.findIndex(lesson => lesson.id === lessonId);
    if (lessonIndex === -1) {
      return NextResponse.json(
        { error: "Lesson not found in this course" },
        { status: 404 }
      );
    }

    // Validate new order
    if (newOrder < 1 || newOrder > lessons.length) {
      return NextResponse.json(
        { error: "Invalid new order position" },
        { status: 400 }
      );
    }

    const currentOrder = lessonIndex + 1;
    
    // No change needed
    if (currentOrder === newOrder) {
      return NextResponse.json({
        success: true,
        message: "Lesson order unchanged",
      });
    }

    // Reorder lessons
    const updatedLessons = [...lessons];
    const [movedLesson] = updatedLessons.splice(lessonIndex, 1);
    updatedLessons.splice(newOrder - 1, 0, movedLesson);

    // Update orders in transaction
    await prisma.$transaction(
      updatedLessons.map((lesson, index) =>
        prisma.lesson.update({
          where: { id: lesson.id },
          data: { order: index + 1 },
        })
      )
    );

    logger.info(`Lesson ${lessonId} reordered to position ${newOrder} by ${session.user.id}`);

    return NextResponse.json({
      success: true,
      message: "Lessons reordered successfully",
    });
  } catch (error: any) {
    logger.error("Lesson reorder error:", error);
    
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Invalid request data", details: error.issues },
        { status: 400 }
      );
    }
    
    return NextResponse.json(
      { error: "Failed to reorder lessons" },
      { status: 500 }
    );
  }
}