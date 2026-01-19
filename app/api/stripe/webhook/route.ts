// app/api/stripe/webhook/route.ts
import { NextResponse } from "next/server";
import Stripe from "stripe";
import { prisma } from "@/lib/prisma";
import { headers } from "next/headers";
import logger from "@/lib/logger";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2025-12-15.clover",
});

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!;

export async function POST(request: Request) {
  const body = await request.text();

  const headerList = await headers();
  const sig = headerList.get("stripe-signature");

  if (!sig) {
    logger.error("Missing stripe-signature header");
    return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(body, sig, webhookSecret);
  } catch (err: any) {
    logger.error("Webhook signature verification failed:", err.message);
    return NextResponse.json(
      { error: "Webhook Error: Invalid signature" },
      { status: 400 }
    );
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;

    const userId = session.metadata?.userId;
    const courseId = session.metadata?.courseId;
    const amount = session.amount_total ? session.amount_total / 100 : 0;

    if (!userId || !courseId) {
      logger.error("Missing metadata in checkout session");
      return NextResponse.json({ error: "Missing metadata" }, { status: 400 });
    }

    const existing = await prisma.enrollment.findUnique({
      where: {
        userId_courseId: { userId, courseId },
      },
    });

    if (existing?.paymentIntentId === session.payment_intent) {
      return NextResponse.json({ received: true });
    }

    const platformFee = amount * 0.2;
    const instructorEarning = amount - platformFee;

    await prisma.enrollment.upsert({
      where: { userId_courseId: { userId, courseId } },
      update: {
        pricePaid: amount,
        paymentIntentId: session.payment_intent as string,
        platformFee,
        instructorEarning,
      },
      create: {
        userId,
        courseId,
        pricePaid: amount,
        paymentIntentId: session.payment_intent as string,
        platformFee,
        instructorEarning,
        progress: 0,
      },
    });

    logger.info(`Enrollment created for user ${userId} in course ${courseId}`);
  }

  return NextResponse.json({ received: true });
}

// ← This is the new correct way (replaces old config export)
export const bodyParser = false;