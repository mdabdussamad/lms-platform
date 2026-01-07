// app/api/courses/detail/[courseId]/route.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ courseId: string }> }  // ← params is Promise
) {
  const params = await context.params;  // ← Await it
  const courseId = params.courseId;

  try {
    const session = await getServerSession(authOptions);

    // Fetch instructorId separately (now safe)
    const courseCheck = await prisma.course.findUnique({
      where: { id: courseId },
      select: { id: true, published: true, instructorId: true },
    });

    if (!courseCheck) {
      return NextResponse.json({ error: "Course not found" }, { status: 404 });
    }

    const canViewUnpublished =
      session?.user?.role === "ADMIN" || session?.user?.id === courseCheck.instructorId;

    const course = await prisma.course.findUnique({
      where: { id: courseId },
      include: {
        instructor: {
          select: { id: true, name: true, image: true },
        },
        lessons: {
          where: canViewUnpublished ? {} : { published: true },
          orderBy: { order: "asc" },
          select: {
            id: true,
            title: true,
            description: true,
            duration: true,
            videoUrl: true,
            content: true,
            order: true,
            published: true,
          },
        },
      },
    });

    if (!course) {
      return NextResponse.json({ error: "Course not found" }, { status: 404 });
    }

    // Hide unpublished from non-owners
    if (
      !course.published &&
      !(session?.user?.role === "ADMIN" || session?.user?.id === courseCheck.instructorId)
    ) {
      return NextResponse.json({ error: "Course not found" }, { status: 404 });
    }

    return NextResponse.json(course);
  } catch (error) {
    console.error("Error fetching course detail:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}