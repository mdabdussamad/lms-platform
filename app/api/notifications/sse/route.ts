// app/api/notifications/sse/route.ts
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const stream = new ReadableStream({
    async start(controller) {
      // Send initial notifications
      controller.enqueue(`data: ${JSON.stringify({ type: "init" })}\n\n`);
      
      // Keep connection alive (production: use Redis pub/sub)
      const interval = setInterval(() => {
        controller.enqueue(`data: ${JSON.stringify({ type: "heartbeat" })}\n\n`);
      }, 30000);

      request.signal.addEventListener("abort", () => {
        clearInterval(interval);
        controller.close();
      });
    },
  });

  return new NextResponse(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      "Connection": "keep-alive",
      "Access-Control-Allow-Origin": "*",
    },
  });
}