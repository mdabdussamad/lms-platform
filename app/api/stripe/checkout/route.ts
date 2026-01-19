// app/api/stripe/checkout/route.ts
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2025-12-15.clover",
});

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { courseId } = await request.json();

  const course = await prisma.course.findUnique({
    where: { id: courseId },
    select: { id: true, title: true, price: true, thumbnail: true, published: true },
  });

  if (!course || !course.published) {
    return NextResponse.json({ error: "Course not available" }, { status: 404 });
  }

  if (course.price === 0) {
    // Free course - direct enrollment
    await prisma.enrollment.upsert({
      where: {
        userId_courseId: {
          userId: session.user.id,
          courseId,
        },
      },
      update: {},
      create: {
        userId: session.user.id,
        courseId,
        progress: 0,
        pricePaid: 0,
      },
    });

    return NextResponse.json({ url: `/learn/${courseId}` });
  }

  // Paid course
  const stripeSession = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    line_items: [
      {
        price_data: {
          currency: "usd",
          product_data: {
            name: course.title,
            images: course.thumbnail ? [course.thumbnail] : undefined,
          },
          unit_amount: Math.round(course.price * 100),
        },
        quantity: 1,
      },
    ],
    mode: "payment",
    success_url: `${process.env.NEXT_PUBLIC_APP_URL}/payment/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/courses/${courseId}`,
    metadata: {
      userId: session.user.id,
      courseId: course.id,
      price: course.price.toString(),
    },
  });

  return NextResponse.json({ url: stripeSession.url });
}