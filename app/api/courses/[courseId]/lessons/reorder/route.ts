// app/api/courses/[courseId]/lessons/reorder/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { z } from "zod";
import logger from "@/lib/logger";

// Accept full ordered list of lesson IDs (best for drag-and-drop)
const reorderSchema = z.object({
  lessonIds: z.array(z.string()).min(1, "At least one lesson ID is required"),
});

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ courseId: string }> }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Authentication required" }, { status: 401 });
    }

    if (session.user.role !== "INSTRUCTOR" && session.user.role !== "ADMIN") {
      return NextResponse.json({ error: "Instructor or Admin role required" }, { status: 403 });
    }

    const { courseId } = await params;

    if (!courseId) {
      return NextResponse.json({ error: "Course ID is required" }, { status: 400 });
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
        { error: "Unauthorized to reorder lessons in this course" },
        { status: 403 }
      );
    }

    // Parse and validate body
    let body;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
    }

    const { lessonIds } = reorderSchema.parse(body);

    // Fetch all lessons in the course to validate
    const existingLessons = await prisma.lesson.findMany({
      where: { courseId },
      select: { id: true },
    });

    const existingIds = new Set(existingLessons.map((l) => l.id));

    // Ensure all provided lesson IDs belong to this course
    for (const id of lessonIds) {
      if (!existingIds.has(id)) {
        return NextResponse.json(
          { error: `Lesson ID ${id} does not belong to this course` },
          { status: 400 }
        );
      }
    }

    // Ensure no duplicates and correct count
    const uniqueIds = new Set(lessonIds);
    if (uniqueIds.size !== lessonIds.length) {
      return NextResponse.json({ error: "Duplicate lesson IDs provided" }, { status: 400 });
    }

    if (uniqueIds.size !== existingLessons.length) {
      return NextResponse.json(
        { error: "Number of lessons does not match course lessons" },
        { status: 400 }
      );
    }

    // Update orders in a transaction
    await prisma.$transaction(
      lessonIds.map((id, index) =>
        prisma.lesson.update({
          where: { id },
          data: { order: index + 1 },
        })
      )
    );

    logger.info(
      `Lessons reordered in course ${courseId} by user ${session.user.id}. New order: ${lessonIds.join(", ")}`
    );

    return NextResponse.json({
      success: true,
      message: "Lessons reordered successfully",
    });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Validation failed", details: error.issues },
        { status: 400 }
      );
    }

    logger.error("Lesson reorder error:", error);
    return NextResponse.json({ error: "Failed to reorder lessons" }, { status: 500 });
  }
}