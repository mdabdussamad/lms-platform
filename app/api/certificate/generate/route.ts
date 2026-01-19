// app/api/certificate/generate/route.ts
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import path from "path";
import { writeFile, mkdir } from "fs/promises";
import { v4 as uuidv4 } from "uuid";

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);

  if (!session || !session.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { courseId } = await request.json();

  if (!courseId) {
    return NextResponse.json({ error: "courseId is required" }, { status: 400 });
  }

  const enrollment = await prisma.enrollment.findUnique({
    where: { userId_courseId: { userId: session.user.id, courseId } },
    include: { course: true },
  });

  if (!enrollment || enrollment.progress < 99.9) {
    return NextResponse.json({ error: "Course not completed" }, { status: 400 });
  }

  // Generate unique certificate ID
  const certificateId = uuidv4().slice(0, 8).toUpperCase();

  // Create PDF
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([842, 595]); // A4 landscape
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);

  const { width, height } = page.getSize();

  page.drawText("Certificate of Completion", {
    x: width / 2 - 200,
    y: height - 120,
    size: 36,
    font: fontBold,
    color: rgb(0.1, 0.4, 0.8),
  });

  page.drawText(`This certifies that`, {
    x: width / 2 - 150,
    y: height - 180,
    size: 20,
    font,
  });

  page.drawText(session.user.name || "Student Name", {
    x: width / 2 - 150,
    y: height - 220,
    size: 28,
    font: fontBold,
    color: rgb(0.2, 0.6, 0.2),
  });

  page.drawText(`has successfully completed`, {
    x: width / 2 - 150,
    y: height - 260,
    size: 20,
    font,
  });

  page.drawText(enrollment.course.title, {
    x: width / 2 - 200,
    y: height - 300,
    size: 24,
    font: fontBold,
    color: rgb(0.1, 0.4, 0.8),
  });

  page.drawText(`Issued on ${new Date().toLocaleDateString()}`, {
    x: width / 2 - 150,
    y: height - 380,
    size: 16,
    font,
  });

  page.drawText(`Certificate ID: ${certificateId}`, {
    x: width / 2 - 100,
    y: height - 420,
    size: 14,
    font,
    color: rgb(0.5, 0.5, 0.5),
  });

  const pdfBytes = await pdfDoc.save();

  // Save to public/certificates
  const dir = path.join(process.cwd(), "public", "certificates");
  await mkdir(dir, { recursive: true });

  const fileName = `cert-${certificateId}-${session.user.id}-${courseId}.pdf`;
  const filePath = path.join(dir, fileName);
  await writeFile(filePath, pdfBytes);

  const url = `/certificates/${fileName}`;

  // Save/update in DB
  await prisma.certificate.upsert({
    where: { userId_courseId: { userId: session.user.id, courseId } },
    update: { downloadUrl: url, certificateId },
    create: {
      userId: session.user.id,
      courseId,
      certificateId,
      downloadUrl: url,
    },
  });

  return NextResponse.json({ url, certificateId });
}