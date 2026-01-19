// app/api/auth/forgot-password/route.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { sendEmail } from "@/lib/email";
import crypto from "crypto";
import { z } from "zod";

const schema = z.object({
  email: z.string().min(1, "Email is required").email("Invalid email address"),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email } = schema.parse(body);

    const user = await prisma.user.findUnique({ where: { email } });

    // Always return success (security: don't leak if email exists)
    if (!user) {
      return NextResponse.json(
        {
          success: true,
          message: "If the email exists, a reset link has been sent.",
        },
        { status: 200 },
      );
    }

    // Generate secure token
    const token = crypto.randomBytes(32).toString("hex");
    const expires = new Date(Date.now() + 60 * 60 * 1000); // 1 hour

    // Now safe to use identifier in upsert
    await prisma.passwordResetToken.deleteMany({
      where: { identifier: email },
       });
    await prisma.passwordResetToken.create({
      data: {
        identifier: email,
        token,
        expires,       
      },
    });

    const resetUrl = `${process.env.NEXT_PUBLIC_APP_URL}/auth/reset-password?token=${token}`;

    await sendEmail({
      to: email,
      subject: "Reset Your Password",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #ddd; border-radius: 10px; text-align: center;">
          <h2>Password Reset Request</h2>
          <p>Hello <strong>${user.name || "User"}</strong>,</p>
          <p>You requested a password reset. Click the button below to set a new password:</p>
          <div style="margin: 30px 0;">
            <a href="${resetUrl}" style="background: #0070f3; color: white; padding: 14px 28px; text-decoration: none; border-radius: 8px; font-weight: bold; font-size: 16px;">
              Reset Password
            </a>
          </div>
          <p><small>This link will expire in 1 hour.</small></p>
          <p><small>If you didn't request this, please ignore this email.</small></p>
        </div>
      `,
    });

    return NextResponse.json(
      { success: true, message: "Password reset email sent" },
      { status: 200 },
    );
  } catch (error: any) {
    console.error("Forgot password error:", error);

    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Invalid email" }, { status: 400 });
    }

    return NextResponse.json(
      { error: "Something went wrong. Please try again later." },
      { status: 500 },
    );
  }
}
