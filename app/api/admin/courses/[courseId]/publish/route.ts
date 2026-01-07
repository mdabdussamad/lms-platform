// app/api/admin/courses/[id]/publish/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session || session.user.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const { published } = await request.json();
    
    const course = await prisma.course.update({
      where: { id: params.id },
      data: { published },
    });

    return NextResponse.json(course);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to update course status" },
      { status: 500 }
    );
  }
}