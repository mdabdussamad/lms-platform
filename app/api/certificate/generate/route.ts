// app/api/certificate/generate/route.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { courseId } = await req.json();

  const enrollment = await prisma.enrollment.findUnique({
    where: {
      userId_courseId: {
        userId: session.user.id,
        courseId,
      },
    },
    include: { course: true },
  });

  if (!enrollment || enrollment.progress < 100) {
    return NextResponse.json({ error: "Course not completed" }, { status: 400 });
  }

  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([842, 595]); // A4 size
  const font = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const { width, height } = page.getSize();

  page.drawText("Certificate of Completion", {
    x: 100,
    y: height - 100,
    size: 40,
    font,
    color: rgb(0.15, 0.35, 0.65),
  });

  page.drawText(session.user.name || "Student", {
    x: 100,
    y: height - 180,
    size: 32,
    font,
    color: rgb(0, 0, 0),
  });

  page.drawText("has successfully completed the course", {
    x: 100,
    y: height - 240,
    size: 20,
    color: rgb(0.3, 0.3, 0.3),
  });

  page.drawText(enrollment.course.title, {
    x: 100,
    y: height - 290,
    size: 26,
    font,
    color: rgb(0.1, 0.5, 0.1),
  });

  page.drawText(
    `Issued on: ${new Date().toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })}`,
    {
      x: 100,
      y: height - 380,
      size: 16,
      color: rgb(0.4, 0.4, 0.4),
    }
  );

  const pdfBytes = await pdfDoc.save();

  // ← Explicit cast fixes TypeScript error
  return new NextResponse(pdfBytes as BodyInit, {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${enrollment.course.title
        .replace(/[^a-z0-9]/gi, "_")
        .toLowerCase()}-certificate.pdf"`,
    },
  });
}