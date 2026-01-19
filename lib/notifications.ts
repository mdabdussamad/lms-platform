// lib/notifications.ts
import { Resend } from "resend";
import Pusher from "pusher";
import { prisma } from "@/lib/prisma";
import logger from "@/lib/logger";

const resend = new Resend(process.env.RESEND_API_KEY);

// Initialize Pusher server-side
const pusher = new Pusher({
  appId: process.env.PUSHER_APP_ID!,
  key: process.env.NEXT_PUBLIC_PUSHER_KEY!,
  secret: process.env.PUSHER_SECRET!,
  cluster: process.env.NEXT_PUBLIC_PUSHER_CLUSTER!,
  useTLS: true,
});

export async function sendWelcomeEmail(user: { id: string; email: string; name?: string | null }) {
  try {
    await resend.emails.send({
      from: "LearnHub <no-reply@yourdomain.com>",
      to: user.email,
      subject: "Welcome to LearnHub LMS! 🎉",
      html: `
        <h1>Hello ${user.name || "Learner"}!</h1>
        <p>Your account is ready. Start exploring courses today!</p>
        <a href="${process.env.NEXT_PUBLIC_APP_URL}" style="background:#3b82f6;color:white;padding:12px 24px;text-decoration:none;border-radius:6px;">Browse Courses</a>
      `,
    });

    const notification = {
      id: crypto.randomUUID(),
      type: "welcome",
      title: "Welcome aboard!",
      message: "Your account is active. Start exploring courses now!",
      read: false,
      url: "/",
      createdAt: new Date().toISOString(),
    };

    await prisma.notification.create({
      data: { ...notification, userId: user.id },
    });

    // Real-time push via Pusher
    await pusher.trigger(`private-user-${user.id}`, "new-notification", notification);

    logger.info(`Welcome sent to ${user.email}`);
  } catch (err) {
    logger.error("Welcome notification failed:", err);
  }
}

export async function sendEnrollmentEmail(
  userId: string,
  email: string,
  courseTitle: string,
  courseId: string
) {
  try {
    await resend.emails.send({
      from: "LearnHub <no-reply@yourdomain.com>",
      to: email,
      subject: `You're enrolled in "${courseTitle}"! 📚`,
      html: `
        <h1>Congratulations!</h1>
        <p>You are now enrolled in <strong>${courseTitle}</strong>.</p>
        <a href="${process.env.NEXT_PUBLIC_APP_URL}/learn/${courseId}" style="background:#10b981;color:white;padding:12px 24px;text-decoration:none;border-radius:6px;">Start Course</a>
      `,
    });

    const notification = {
      id: crypto.randomUUID(),
      type: "enrollment",
      title: "New Enrollment",
      message: `You've joined "${courseTitle}"`,
      read: false,
      url: `/learn/${courseId}`,
      createdAt: new Date().toISOString(),
    };

    await prisma.notification.create({
      data: { ...notification, userId },
    });

    await pusher.trigger(`private-user-${userId}`, "new-notification", notification);

    logger.info(`Enrollment notification sent for course ${courseId}`);
  } catch (err) {
    logger.error("Enrollment notification failed:", err);
  }
}

export async function sendCertificateEmail(
  userId: string,
  email: string,
  courseTitle: string,
  certificateUrl: string
) {
  try {
    await resend.emails.send({
      from: "LearnHub <no-reply@yourdomain.com>",
      to: email,
      subject: `🎓 Your Certificate for "${courseTitle}" is Ready!`,
      html: `
        <h1>Congratulations!</h1>
        <p>You've completed <strong>${courseTitle}</strong>!</p>
        <a href="${certificateUrl}" style="background:#f59e0b;color:white;padding:12px 24px;text-decoration:none;border-radius:6px;">Download Certificate</a>
      `,
    });

    const notification = {
      id: crypto.randomUUID(),
      type: "certificate",
      title: "Certificate Ready!",
      message: `Download your "${courseTitle}" certificate now`,
      read: false,
      url: certificateUrl,
      createdAt: new Date().toISOString(),
    };

    await prisma.notification.create({
      data: { ...notification, userId },
    });

    await pusher.trigger(`private-user-${userId}`, "new-notification", notification);

    logger.info(`Certificate notification sent for ${userId}`);
  } catch (err) {
    logger.error("Certificate notification failed:", err);
  }
}