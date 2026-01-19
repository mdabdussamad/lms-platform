// app/api/admin/users/role/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

// Updated schema with correct Zod v3+ syntax
const updateRoleSchema = z.object({
  userId: z.string().min(1, "User ID is required"),
  role: z.enum(["STUDENT", "INSTRUCTOR", "ADMIN"], {
    message: "Invalid role. Must be STUDENT, INSTRUCTOR, or ADMIN",
  }),
});

export async function PUT(request: NextRequest) {
  try {
    // 1. Authenticate and authorize (ADMIN only)
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // 2. Parse and validate request body
    let body;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
    }

    const parseResult = updateRoleSchema.safeParse(body);

    if (!parseResult.success) {
      // Fixed: Use .issues instead of .errors
      const errorMessage = parseResult.error.issues[0]?.message || "Invalid input";

      return NextResponse.json({ error: errorMessage }, { status: 400 });
    }

    const { userId, role } = parseResult.data;

    // 3. Prevent admin from demoting themselves
    if (userId === session.user.id && role !== "ADMIN") {
      return NextResponse.json(
        { error: "Cannot remove ADMIN role from your own account" },
        { status: 403 },
      );
    }

    // 4. Update the user's role
    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: { role },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        image: true,
        isActive: true,
        updatedAt: true,
      },
    });

    // 5. Success response
    return NextResponse.json({
      success: true,
      message: "User role updated successfully",
      user: updatedUser,
    });
  } catch (error: any) {
    console.error("Error updating user role:", error);

    if (error.code === "P2025") {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    return NextResponse.json({ error: "Failed to update user role" }, { status: 500 });
  }
}
