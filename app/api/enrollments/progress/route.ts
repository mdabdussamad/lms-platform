// app/api/enrollments/progress/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import logger from "@/lib/logger";

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { courseId, lessonId, watchedTime, completed } = body;

    if (!courseId || !lessonId) {
      return NextResponse.json({ error: "courseId and lessonId are required" }, { status: 400 });
    }

    // 1. Verify enrollment exists
    const enrollment = await prisma.enrollment.findUnique({
      where: {
        userId_courseId: {
          userId: session.user.id,
          courseId,
        },
      },
      include: {
        course: {
          include: {
            lessons: {
              select: { id: true },
            },
          },
        },
      },
    });

    if (!enrollment) {
      return NextResponse.json({ error: "Not enrolled in this course" }, { status: 404 });
    }

    // 2. Update watched time (incremental)
    if (typeof watchedTime === "number" && watchedTime > 0) {
      await prisma.progress.upsert({
        where: {
          userId_lessonId: {
            userId: session.user.id,
            lessonId,
          },
        },
        update: {
          watchedTime: { increment: watchedTime },
          lastWatched: new Date(),
        },
        create: {
          userId: session.user.id,
          lessonId,
          courseId,
          watchedTime,
          lastWatched: new Date(),
        },
      });
    }

    // 3. Update completion status (if provided)
    let updatedEnrollment = enrollment;

    if (typeof completed === "boolean") {
      let completedLessons = [...enrollment.completedLessons];

      if (completed) {
        if (!completedLessons.includes(lessonId)) {
          completedLessons.push(lessonId);
        }
      } else {
        completedLessons = completedLessons.filter((id) => id !== lessonId);
      }

      const totalLessons = enrollment.course.lessons.length;
      const progress = totalLessons > 0 ? (completedLessons.length / totalLessons) * 100 : 0;

      updatedEnrollment = await prisma.enrollment.update({
        where: {
          userId_courseId: {
            userId: session.user.id,
            courseId,
          },
        },
        data: {
          progress,
          completedLessons,
          lastAccessedAt: new Date(),
        },
        include: {
          course: {
            include: {
              lessons: {
                select: { id: true }, // only need IDs for count
              },
            },
          },
        },
      });

      logger.info(
        `Progress updated for user ${session.user.id} in course ${courseId}: ${
          completedLessons.length
        }/${totalLessons} completed (${progress.toFixed(1)}%)`,
      );
    }

    return NextResponse.json({
      success: true,
      enrollment: updatedEnrollment,
      message: completed !== undefined ? "Lesson completion updated" : "Progress tracked",
    });
  } catch (error: any) {
    logger.error("Progress update failed:", error);
    return NextResponse.json({ error: "Failed to update progress" }, { status: 500 });
  }
}
