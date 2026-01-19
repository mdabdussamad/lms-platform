// app/api/courses/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";
import { authOptions } from "@/lib/auth";
import { courseSchema, validateRequest, CourseInput } from "@/lib/validation";
import logger, { auditLog } from "@/lib/logger";

// GET /api/courses - List and search published courses (public endpoint)
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    const category = searchParams.get("category");
    const search = searchParams.get("search");
    const level = searchParams.get("level");
    const minPrice = searchParams.get("minPrice");
    const maxPrice = searchParams.get("maxPrice");
    const sort = searchParams.get("sort") || "newest";
    const page = Math.max(1, parseInt(searchParams.get("page") || "1"));
    const limit = Math.min(50, Math.max(1, parseInt(searchParams.get("limit") || "12")));
    const skip = (page - 1) * limit;

    // Build dynamic where clause
    const whereClause: any = {
      published: true,
    };

    if (category) whereClause.category = category;
    if (level) whereClause.level = level;
    if (minPrice || maxPrice) {
      whereClause.price = {};
      if (minPrice) whereClause.price.gte = parseFloat(minPrice);
      if (maxPrice) whereClause.price.lte = parseFloat(maxPrice);
    }
    if (search) {
      whereClause.OR = [
        { title: { contains: search, mode: "insensitive" } },
        { description: { contains: search, mode: "insensitive" } },
        { instructor: { name: { contains: search, mode: "insensitive" } } },
      ];
    }

    // Dynamic sorting
    let orderBy: any = { createdAt: "desc" };

    switch (sort) {
      case "popular":
        orderBy = { enrolledStudents: "desc" };
        break;
      case "price-low":
        orderBy = { price: "asc" };
        break;
      case "price-high":
        orderBy = { price: "desc" };
        break;
      case "rating":
        orderBy = { averageRating: "desc" };
        break;
      case "newest":
      default:
        orderBy = { createdAt: "desc" };
        break;
    }

    const [courses, total] = await Promise.all([
      prisma.course.findMany({
        where: whereClause,
        include: {
          instructor: {
            select: { id: true, name: true, image: true },
          },
          _count: {
            select: {
              enrollments: true,
              lessons: true,
              reviews: true,
            },
          },
          lessons: {
            select: { duration: true },
          },
        },
        orderBy,
        skip,
        take: limit,
      }),
      prisma.course.count({ where: whereClause }),
    ]);

    // Safely calculate total duration (handle null duration)
    const coursesWithDuration = courses.map((course) => ({
      ...course,
      totalDuration: course.lessons.reduce(
        (sum, lesson) => sum + (lesson.duration ?? 0), // ← Fixed: null-safe
        0
      ),
    }));

    return NextResponse.json({
      courses: coursesWithDuration,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
        hasNext: page < Math.ceil(total / limit),
        hasPrev: page > 1,
      },
    });
  } catch (error: any) {
    logger.error("Failed to fetch courses:", error);
    return NextResponse.json({ error: "Failed to load courses" }, { status: 500 });
  }
}

// POST /api/courses - Create new course (Instructor or Admin only)
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Authentication required" }, { status: 401 });
    }

    if (session.user.role !== "INSTRUCTOR" && session.user.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Only instructors and admins can create courses" },
        { status: 403 },
      );
    }

    // Parse and validate body
    let body;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
    }

    const validatedData = await validateRequest<CourseInput>(courseSchema, body);

    // Optional: Limit free instructors to 3 courses
    if (session.user.role === "INSTRUCTOR") {
      const courseCount = await prisma.course.count({
        where: { instructorId: session.user.id },
      });

      if (courseCount >= 3) {
        return NextResponse.json(
          {
            error:
              "Free instructors are limited to 3 courses. Upgrade to premium for unlimited courses.",
          },
          { status: 403 },
        );
      }
    }

    // Create course
    const course = await prisma.course.create({
      data: {
        title: validatedData.title,
        description: validatedData.description,
        price: validatedData.price ?? 0,
        category: validatedData.category,
        thumbnail: validatedData.thumbnail,
        level: validatedData.level ?? "beginner",
        language: validatedData.language ?? "English",
        prerequisites: validatedData.prerequisites ?? [],
        objectives: validatedData.objectives ?? [],
        published: validatedData.published ?? false,
        featured: validatedData.featured ?? false,
        instructorId: session.user.id,
      },
      include: {
        instructor: {
          select: { id: true, name: true, image: true },
        },
      },
    });

    // Audit logging
    auditLog("COURSE_CREATED", session.user.id, {
      courseId: course.id,
      title: course.title,
      instructorId: session.user.id,
    });

    logger.info(`Course created: ${course.id} by user ${session.user.id}`);

    return NextResponse.json(
      {
        success: true,
        data: course,
        message: "Course created successfully",
      },
      { status: 201 },
    );
  } catch (error: any) {
    logger.error("Course creation error:", error);

    if (error.message?.startsWith("Validation failed:")) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ error: "Failed to create course" }, { status: 500 });
  }
}

// Optional: Add caching for public GET
export const revalidate = 60; // Revalidate every 60 seconds (ISR)