// components/chat/ChatRoom.tsx
"use client";

import { useEffect, useState, useRef } from "react";
import { useSession } from "next-auth/react";
import Pusher from "pusher-js";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Send } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";

interface Message {
  id: string;
  userId: string;
  name: string;
  text: string;
  timestamp: Date;
}

interface Member {
  id: string;
  info: {
    name: string;
    image?: string;
  };
}

export default function ChatRoom({ courseId }: { courseId: string }) {
  const { data: session } = useSession();
  const [messages, setMessages] = useState<Message[]>([]);
  const [message, setMessage] = useState("");
  const [members, setMembers] = useState<Member[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!session?.user?.id) return;

    const pusher = new Pusher(process.env.NEXT_PUBLIC_PUSHER_KEY!, {
      cluster: process.env.NEXT_PUBLIC_PUSHER_CLUSTER!,
      forceTLS: true, // Modern TLS enforcement
      authEndpoint: "/api/pusher/auth",
      // No auth headers needed — server uses cookies/session
    });

    const channelName = `presence-course-${courseId}`;
    const channel = pusher.subscribe(channelName);

    // Presence events
    channel.bind("pusher:subscription_succeeded", (data: any) => {
      setMembers(Object.values(data.members) as Member[]);
    });

    channel.bind("pusher:member_added", (member: Member) => {
      setMembers((prev) => [...prev, member]);
    });

    channel.bind("pusher:member_removed", (member: Member) => {
      setMembers((prev) => prev.filter((m) => m.id !== member.id));
    });

    // New message
    channel.bind("new-message", (data: Message) => {
      setMessages((prev) => [...prev, data]);
      scrollToBottom();
    });

    // Typing indicator
    channel.bind("typing", (data: { userId: string }) => {
      if (data.userId !== session.user.id) {
        setIsTyping(true);
        setTimeout(() => setIsTyping(false), 2000);
      }
    });

    return () => {
      channel.unbind_all();
      pusher.unsubscribe(channelName);
      pusher.disconnect();
    };
  }, [session, courseId]);

  const sendMessage = async () => {
    if (!message.trim() || !session?.user?.id) return;

    const newMessage: Message = {
      id: crypto.randomUUID(),
      userId: session.user.id,
      name: session.user.name || session.user.email?.split("@")[0] || "Anonymous",
      text: message,
      timestamp: new Date(),
    };

    // Trigger client event (Pusher client-to-client)
    const channel = new Pusher(process.env.NEXT_PUBLIC_PUSHER_KEY!, {
      cluster: process.env.NEXT_PUBLIC_PUSHER_CLUSTER!,
    }).subscribe(`presence-course-${courseId}`);

    channel.trigger("client-new-message", newMessage);

    setMessages((prev) => [...prev, newMessage]);
    setMessage("");
    scrollToBottom();
  };

  const handleTyping = () => {
    const channel = new Pusher(process.env.NEXT_PUBLIC_PUSHER_KEY!, {
      cluster: process.env.NEXT_PUBLIC_PUSHER_CLUSTER!,
    }).subscribe(`presence-course-${courseId}`);

    channel.trigger("client-typing", { userId: session?.user.id });
  };

  const scrollToBottom = () => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  if (!session?.user) {
    return <div className="text-center p-8 text-muted-foreground">Please login to join the chat</div>;
  }

  return (
    <div className="flex flex-col h-[500px] border rounded-lg overflow-hidden">
      {/* Header */}
      <div className="bg-primary text-primary-foreground p-4">
        <h3 className="font-semibold">Course Chat Room</h3>
        <p className="text-sm opacity-90">
          {members.length} online • {session.user.name || "You"}
        </p>
      </div>

      {/* Online Users */}
      <div className="p-3 bg-muted/50 border-b flex gap-2 flex-wrap">
        {members.map((member) => (
          <div key={member.id} className="flex items-center gap-2 bg-background px-3 py-1 rounded-full">
            <Avatar className="h-6 w-6">
              <AvatarImage src={member.info.image} />
              <AvatarFallback>{member.info.name[0]}</AvatarFallback>
            </Avatar>
            <span className="text-xs font-medium">{member.info.name}</span>
          </div>
        ))}
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1 p-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-3 mb-4 ${
              msg.userId === session.user.id ? "justify-end" : "justify-start"
            }`}
          >
            <Avatar className="h-8 w-8">
              <AvatarImage src={msg.userId === session.user.id ? session.user.image ?? undefined : undefined} />
              <AvatarFallback>{msg.name[0]}</AvatarFallback>
            </Avatar>
            <div
              className={`max-w-[70%] rounded-lg p-3 ${
                msg.userId === session.user.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted"
              }`}
            >
              <p className="text-sm font-medium">{msg.name}</p>
              <p>{msg.text}</p>
              <p className="text-xs opacity-70 mt-1">
                {new Date(msg.timestamp).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="text-sm text-muted-foreground italic">Someone is typing...</div>
        )}

        <div ref={scrollRef} />
      </ScrollArea>

      {/* Input */}
      <div className="border-t p-4">
        <div className="flex gap-2">
          <Input
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              handleTyping();
            }}
            placeholder="Type a message..."
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />
          <Button onClick={sendMessage}>
            <Send className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}