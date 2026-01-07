// app/api/auth/verify-email/route.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  const token = request.nextUrl.searchParams.get("token");

  if (!token) {
    return NextResponse.json({ error: "Missing token" }, { status: 400 });
  }

  try {
    const verificationToken = await prisma.verificationToken.findUnique({
      where: { token },
      include: { User: true },
    });

    if (!verificationToken) {
      return NextResponse.json({ error: "Invalid or expired token" }, { status: 400 });
    }

    if (verificationToken.expires < new Date()) {
      // Clean up expired token
      await prisma.verificationToken.delete({ where: { id: verificationToken.id } });
      return NextResponse.json({ error: "Token has expired" }, { status: 400 });
    }

    // Mark user as verified
    await prisma.user.update({
      where: { id: verificationToken.userId! },
      data: { emailVerified: new Date() },
    });

    // Delete the token
    await prisma.verificationToken.delete({ where: { id: verificationToken.id } });

    console.log(`Email verified for user: ${verificationToken.identifier}`);

    // Redirect to success page or login
    return NextResponse.redirect(`${process.env.APP_URL || "http://localhost:3000"}/login?verified=true`);
  } catch (error) {
    console.error("Verification error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}