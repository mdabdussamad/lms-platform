// app/api/health/route.ts
import { NextResponse } from "next/server";

export async function GET() {
  try {
    // Optional: Add a quick DB check if needed
    // await prisma.$queryRaw`SELECT 1`;

    return NextResponse.json(
      {
        status: "healthy",
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
        environment: process.env.NODE_ENV,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Health check failed:", error);
    return NextResponse.json(
      {
        status: "unhealthy",
        error: "Internal server error",
      },
      { status: 500 }
    );
  }
}