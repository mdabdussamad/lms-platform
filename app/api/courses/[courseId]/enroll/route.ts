// app/api/courses/[courseId]/enroll/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";
import { authOptions } from "@/lib/auth";
import logger from "@/lib/logger";

// POST /api/courses/[courseId]/enroll - Enroll student in a course
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ courseId: string }> },
) {
  try {
    const session = await getServerSession(authOptions);

    // Must be logged in
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Authentication required" }, { status: 401 });
    }

    // Only students can enroll
    if (session.user.role !== "STUDENT") {
      return NextResponse.json({ error: "Only students can enroll in courses" }, { status: 403 });
    }

    // Await dynamic param (Next.js 15+)
    const { courseId } = await params;

    if (!courseId) {
      return NextResponse.json({ error: "Course ID is required" }, { status: 400 });
    }

    // Fetch course - must be published and not archived
    const course = await prisma.course.findUnique({
      where: {
        id: courseId,
        published: true,
        archived: false,
      },
      select: {
        id: true,
        title: true,
        price: true,
        thumbnail: true,
        enrolledStudents: true,
        instructor: {
          select: {
            id: true,
            name: true,
            image: true,
          },
        },
      },
    });

    if (!course) {
      return NextResponse.json(
        { error: "Course not found or not available for enrollment" },
        { status: 404 },
      );
    }

    // Prevent double enrollment
    const existingEnrollment = await prisma.enrollment.findUnique({
      where: {
        userId_courseId: {
          userId: session.user.id,
          courseId,
        },
      },
    });

    if (existingEnrollment) {
      return NextResponse.json(
        { error: "You are already enrolled in this course" },
        { status: 409 },
      );
    }

    // Handle paid courses (future-proof)
    if (course.price > 0) {
      return NextResponse.json(
        {
          error: "This is a paid course. Payment integration coming soon.",
          requiresPayment: true,
          price: course.price,
        },
        { status: 402 }, // Payment Required
      );
    }

    // Create enrollment
    const enrollment = await prisma.enrollment.create({
      data: {
        userId: session.user.id,
        courseId,
        pricePaid: course.price, // 0 for free courses
        progress: 0,
        completedLessons: [],
      },
      include: {
        course: {
          select: {
            id: true,
            title: true,
            thumbnail: true,
            price: true,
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

    // Increment enrollment count on course
    await prisma.course.update({
      where: { id: courseId },
      data: {
        enrolledStudents: { increment: 1 },
      },
    });

    logger.info(`Student ${session.user.id} successfully enrolled in course ${courseId}`);

    return NextResponse.json(
      {
        success: true,
        message: "Successfully enrolled in the course!",
        data: enrollment,
      },
      { status: 201 },
    );
  } catch (error: any) {
    logger.error("Enrollment error:", error);

    return NextResponse.json(
      { error: "Failed to enroll in course. Please try again." },
      { status: 500 },
    );
  }
}
