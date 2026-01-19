// app/api/admin/courses/[courseId]/publish/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ courseId: string }> },
) {
  try {
    // 1. Authenticate and authorize (must be ADMIN)
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // 2. Await dynamic route params (required in Next.js 15+)
    const { courseId } = await params;

    if (!courseId) {
      return NextResponse.json({ error: "Course ID is required" }, { status: 400 });
    }

    // 3. Parse request body
    const body = await request.json();
    const { published } = body;

    if (typeof published !== "boolean") {
      return NextResponse.json({ error: "Published field must be a boolean" }, { status: 400 });
    }

    // 4. Update the course publish status
    const updatedCourse = await prisma.course.update({
      where: { id: courseId },
      data: { published },
      select: {
        id: true,
        title: true,
        published: true,
        updatedAt: true,
        // Include any other fields you want to return
      },
    });

    // 5. Success response
    return NextResponse.json(updatedCourse, { status: 200 });
  } catch (error: any) {
    console.error("Error toggling course publish status:", error);

    // Handle Prisma not found error
    if (error.code === "P2025") {
      return NextResponse.json({ error: "Course not found" }, { status: 404 });
    }

    return NextResponse.json({ error: "Failed to update course publish status" }, { status: 500 });
  }
}

// Optional: If you want to support other methods (e.g., GET to check status)
// export async function GET(
//   request: NextRequest,
//   { params }: { params: Promise<{ courseId: string }> }
// ) {
//   // Similar structure...
// }
