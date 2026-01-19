// lib/env.ts
import { z } from "zod";

const envSchema = z.object({
  // Core
  DATABASE_URL: z.string().url(),
  NEXTAUTH_SECRET: z.string().min(32),
  NEXTAUTH_URL: z.string().url(),
  NEXT_PUBLIC_APP_URL: z.string().url(),
  
  // Auth
  GOOGLE_CLIENT_ID: z.string().nonempty(),        
  GOOGLE_CLIENT_SECRET: z.string().nonempty(),
  
  // Email
  RESEND_API_KEY: z.string().nonempty(),
  EMAIL_SERVER: z.string().url(),
  EMAIL_FROM: z.string().email(),
  
  // Cache
  REDIS_URL: z.string().url(),
  
  // Monitoring
  SENTRY_DSN: z.string().url(),
  SENTRY_AUTH_TOKEN: z.string().nonempty(),
  
  // Uploads
  UPLOADTHING_SECRET: z.string().nonempty(),
  UPLOADTHING_APP_ID: z.string().nonempty(),
  UPLOADTHING_TOKEN: z.string().nonempty(),
  NEXT_PUBLIC_UPLOADTHING_URL: z.string().url(),
  
  // AI
  GOOGLE_GENERATIVE_AI_API_KEY: z.string().nonempty(),
  
  // Payments
  NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY: z.string().regex(/^pk_/),
  STRIPE_SECRET_KEY: z.string().regex(/^sk_/),
  STRIPE_WEBHOOK_SECRET: z.string().optional(),
});

declare global {
  namespace NodeJS {
    interface ProcessEnv extends z.infer<typeof envSchema> {}
  }
}

export const env = envSchema.parse(process.env);


