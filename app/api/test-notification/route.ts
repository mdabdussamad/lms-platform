// app/api/test-notification/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: NextRequest) {
  const data = await request.json();
  
  const notification = await prisma.notification.create({
    data: {
      type: data.type,
      title: data.title,
      message: data.message,
      url: data.url,
      userId: "69669f03cfe7e1ce6a549bdb",
      read: false,
    }
  });

  return NextResponse.json({ success: true, notification });
}
