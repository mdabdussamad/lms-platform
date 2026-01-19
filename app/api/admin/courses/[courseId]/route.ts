// app/api/admin/courses/[courseId]/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ courseId: string }> },
) {
  try {
    // 1. Authenticate and authorize (ADMIN only)
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // 2. Await the dynamic params (required in Next.js 15+)
    const { courseId } = await params;

    if (!courseId) {
      return NextResponse.json({ error: "Course ID is required" }, { status: 400 });
    }

    // 3. Delete the course
    // Note: Prisma will automatically fail if the course doesn't exist (P2025)
    await prisma.course.delete({
      where: { id: courseId },
    });

    // 4. Success response
    return NextResponse.json(
      { success: true, message: "Course deleted successfully" },
      { status: 200 },
    );
  } catch (error: any) {
    console.error("Error deleting course:", error);

    // Handle case where course is not found
    if (error.code === "P2025") {
      return NextResponse.json({ error: "Course not found" }, { status: 404 });
    }

    // Generic server error
    return NextResponse.json({ error: "Failed to delete course" }, { status: 500 });
  }
}

// Optional: Add GET if you want to fetch a single course for admin view/edit
// export async function GET(
//   request: NextRequest,
//   { params }: { params: Promise<{ courseId: string }> }
// ) {
//   // Similar pattern...
// }
