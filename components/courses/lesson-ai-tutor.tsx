// components/courses/lesson-ai-tutor.tsx
"use client";

import { useChat } from "@ai-sdk/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Send, Bot, User } from "lucide-react";
import { useState, useEffect } from "react";

interface LessonAITutorProps {
  lessonTitle: string;
  courseTitle: string;
}

export default function LessonAITutor({
  lessonTitle,
  courseTitle,
}: LessonAITutorProps) {
  const [input, setInput] = useState("");

  const { messages, sendMessage, status } = useChat();

  const isLoading = status === "streaming";

  // Send welcome message on first load
  useEffect(() => {
    if (messages.length === 0) {
      sendMessage({
        text: `🤖 Hi! I'm your AI Tutor for **${courseTitle}**  
Lesson: "${lessonTitle}"  

Ask me anything about this lesson — concepts, code, explanations, or summaries!`,
      });
    }
  }, [messages.length, sendMessage, courseTitle, lessonTitle]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    sendMessage({ text: input }); // ← Correct: only text, no role
    setInput("");
  };

  // Extract text from message parts
  const getMessageText = (message: any) => {
    if (message.parts && Array.isArray(message.parts)) {
      return message.parts.map((part: any) => part.text || "").join("");
    }
    return message.text || "";
  };

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="pb-4 border-b">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Bot className="h-5 w-5" />
          AI Tutor
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          {courseTitle} • {lessonTitle}
        </p>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col p-0">
        <ScrollArea className="flex-1 px-4 py-4">
          <div className="space-y-4">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                {m.role === "assistant" && (
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shrink-0 mr-3">
                    <Bot className="h-5 w-5 text-primary-foreground" />
                  </div>
                )}

                <div
                  className={`max-w-[75%] px-4 py-3 rounded-2xl shadow-sm ${
                    m.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted"
                  }`}
                >
                  {getMessageText(m)}
                </div>

                {m.role === "user" && (
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shrink-0 ml-3">
                    <User className="h-5 w-5 text-primary-foreground" />
                  </div>
                )}
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shrink-0 mr-3">
                  <Bot className="h-5 w-5 text-primary-foreground" />
                </div>
                <div className="bg-muted px-4 py-3 rounded-2xl">
                  <span className="animate-pulse">Typing...</span>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        <form onSubmit={handleSubmit} className="p-4 border-t bg-background flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`Ask about "${lessonTitle}"...`}
            disabled={isLoading}
            className="flex-1"
          />
          <Button type="submit" disabled={isLoading || !input.trim()}>
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}