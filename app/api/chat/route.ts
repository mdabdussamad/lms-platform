// app/api/chat/route.ts
import { streamText } from 'ai';
import { google } from '@ai-sdk/google';
import { NextRequest } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();

    const result = await streamText({
      model: google('gemini-1.5-flash'),  
      messages,
      temperature: 0.7,
      maxOutputTokens: 1024,  
    });

    return result.toTextStreamResponse();
  } catch (error) {
    console.error('AI Tutor error:', error);
    return new Response('AI service temporarily unavailable. Please try again.', { status: 500 });
  }
}