// app/api/courses/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";
import { authOptions } from "@/lib/auth";
import { courseSchema, validateRequest, CourseInput } from "@/lib/validation";
import logger, { auditLog } from "@/lib/logger";

// GET /api/courses - Get all published courses
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const search = searchParams.get("search");
    const level = searchParams.get("level");
    const minPrice = searchParams.get("minPrice");
    const maxPrice = searchParams.get("maxPrice");
    const sort = searchParams.get("sort") || "newest";

    const whereClause: any = {
      published: true,
      ...(category && { category }),
      ...(level && { level }),
      ...(minPrice && { price: { gte: parseFloat(minPrice) } }),
      ...(maxPrice && { price: { lte: parseFloat(maxPrice) } }),
      ...(search && {
        OR: [
          { title: { contains: search, mode: "insensitive" } },
          { description: { contains: search, mode: "insensitive" } },
          { instructor: { name: { contains: search, mode: "insensitive" } } },
        ],
      }),
    };

    let orderBy: any = { createdAt: "desc" };
    
    if (sort === "popular") {
      orderBy = { enrollments: { _count: "desc" } };
    } else if (sort === "price-low") {
      orderBy = { price: "asc" };
    } else if (sort === "price-high") {
      orderBy = { price: "desc" };
    } else if (sort === "rating") {
      orderBy = { averageRating: "desc" };
    }

    const courses = await prisma.course.findMany({
      where: whereClause,
      include: {
        instructor: {
          select: { name: true, image: true },
        },
        _count: {
          select: { enrollments: true, lessons: true },
        },
        lessons: {
          select: { duration: true },
        },
      },
      orderBy,
    });

    // Calculate total duration from lessons
    const coursesWithDuration = courses.map(course => ({
      ...course,
      totalDuration: course.lessons.reduce((sum, lesson) => sum + lesson.duration, 0),
    }));

    return NextResponse.json(coursesWithDuration);
  } catch (error) {
    logger.error('Failed to fetch courses:', error);
    return NextResponse.json(
      { error: "Failed to fetch courses" },
      { status: 500 }
    );
  }
}

// POST /api/courses - Create new course (Instructor/Admin only)
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session || (session.user.role !== "INSTRUCTOR" && session.user.role !== "ADMIN")) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await request.json();
    
    // Validate input with proper typing
    const validatedData = await validateRequest<CourseInput>(courseSchema, body);
    
    // Check if user has reached course limit (if applicable)
    const courseCount = await prisma.course.count({
      where: { instructorId: session.user.id },
    });
    
    // Premium feature: Limit free instructors to 3 courses
    if (session.user.role === "INSTRUCTOR" && courseCount >= 3) {
      return NextResponse.json(
        { error: "Course limit reached. Upgrade to premium for more courses." },
        { status: 403 }
      );
    }

    const course = await prisma.course.create({
      data: {
        ...validatedData,
        instructorId: session.user.id,
      },
    });

    // Audit log
    auditLog('COURSE_CREATED', session.user.id, {
      courseId: course.id,
      title: course.title,
    });

    logger.info(`Course created: ${course.id} by ${session.user.id}`);

    return NextResponse.json(course, { status: 201 });
  } catch (error: any) {
    logger.error('Course creation error:', error);
    
    if (error.message.startsWith('Validation failed:')) {
      return NextResponse.json(
        { error: error.message },
        { status: 400 }
      );
    }
    
    return NextResponse.json(
      { error: "Failed to create course" },
      { status: 500 }
    );
  }
}