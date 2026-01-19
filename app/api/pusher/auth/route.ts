// app/api/pusher/auth/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import Pusher from "pusher";

const pusher = new Pusher({
  appId: process.env.PUSHER_APP_ID!,
  key: process.env.NEXT_PUBLIC_PUSHER_KEY!,
  secret: process.env.PUSHER_SECRET!,
  cluster: process.env.NEXT_PUBLIC_PUSHER_CLUSTER!,
  useTLS: true,
});

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { socket_id, channel_name } = body;

    if (!socket_id || !channel_name) {
      return NextResponse.json({ error: "Missing parameters" }, { status: 400 });
    }

    if (channel_name === `private-user-${session.user.id}`) {
      const authResponse = pusher.authorizeChannel(socket_id, channel_name, {
        user_id: session.user.id,
        user_info: {
          name: session.user.name || session.user.email?.split("@")[0] || "User",
          image: session.user.image || null,
        },
      });

      return NextResponse.json(authResponse);
    }

    return NextResponse.json({ error: "Forbidden channel" }, { status: 403 });
  } catch (error) {
    console.error("Pusher auth error:", error);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}