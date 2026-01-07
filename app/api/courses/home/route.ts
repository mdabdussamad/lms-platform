// app/api/courses/home/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const [featured, free] = await Promise.all([
      prisma.course.findMany({
        where: { published: true, featured: true },
        include: {
          instructor: { select: { name: true } },
          _count: { select: { enrollments: true } },
        },
        orderBy: { createdAt: "desc" },
        take: 6,
      }),
      prisma.course.findMany({
        where: { published: true, price: 0 },
        include: {
          instructor: { select: { name: true } },
          _count: { select: { enrollments: true } },
        },
        orderBy: { enrollments: { _count: "desc" } },
        take: 6,
      }),
    ]);

    return NextResponse.json({
      featured,
      free,
    });
  } catch (error) {
    return NextResponse.json({ error: "Failed to load courses" }, { status: 500 });
  }
}