// app/api/courses/[id]/enroll/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";
import { authOptions } from "@/lib/auth";
import logger from "@/lib/logger";

// POST /api/courses/[id]/enroll - Enroll in course
export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      );
    }

    if (session.user.role !== "STUDENT") {
      return NextResponse.json(
        { error: "Only students can enroll in courses" },
        { status: 403 }
      );
    }

    const courseId = params.id;
    
    // Check if course exists and is published
    const course = await prisma.course.findUnique({
      where: { 
        id: courseId,
        published: true,
        archived: false,
      },
    });

    if (!course) {
      return NextResponse.json(
        { error: "Course not found or not available" },
        { status: 404 }
      );
    }

    // Check if already enrolled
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
        { error: "Already enrolled in this course" },
        { status: 409 }
      );
    }

    // TODO: Implement payment processing here for paid courses
    if (course.price > 0) {
      // For now, just create enrollment
      // In production, integrate with Stripe/Payment gateway
    }

    // Create enrollment
    const enrollment = await prisma.enrollment.create({
      data: {
        userId: session.user.id,
        courseId,
        amountPaid: course.price,
      },
      include: {
        course: {
          select: {
            title: true,
            instructor: {
              select: { name: true, email: true },
            },
          },
        },
      },
    });

    // Update course enrollment count
    await prisma.course.update({
      where: { id: courseId },
      data: {
        enrolledStudents: { increment: 1 },
      },
    });

    logger.info(`User ${session.user.id} enrolled in course ${courseId}`);

    // TODO: Send enrollment confirmation email
    // TODO: Add to user's activity feed

    return NextResponse.json({
      success: true,
      data: enrollment,
      message: "Successfully enrolled in course",
    }, { status: 201 });
  } catch (error) {
    logger.error("Enrollment error:", error);
    return NextResponse.json(
      { error: "Failed to enroll in course" },
      { status: 500 }
    );
  }
}