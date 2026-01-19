import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const updateCourseSchema = z.object({
  title: z.string().min(5).optional(),
  description: z.string().min(50).optional(),
  category: z.string().min(1).optional(),
  level: z.enum(["beginner", "intermediate", "advanced"]).optional(),
  price: z.number().min(0).optional(),
  thumbnail: z.string().url().optional().nullable(),
  published: z.boolean().optional(),
});

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getServerSession(authOptions);

  if (!session?.user || session.user.role !== "INSTRUCTOR") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const {id:courseId} = await params;

    // Verify ownership
    const existingCourse = await prisma.course.findUnique({
      where: { id: courseId },
      select: { instructorId: true },
    });

    if (!existingCourse || existingCourse.instructorId !== session.user.id) {
      return NextResponse.json(
        { error: "Course not found or not owned by you" },
        { status: 403 }
      );
    }

    const body = await request.json();
    const validated = updateCourseSchema.parse(body);

    const updatedCourse = await prisma.course.update({
      where: { id: courseId },
      data: validated,
    });

    return NextResponse.json(updatedCourse);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.issues }, { status: 400 });
    }

    console.error("Update course error:", error);
    return NextResponse.json(
      { error: "Failed to update course" },
      { status: 500 }
    );
  }
}