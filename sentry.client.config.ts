// sentry.client.config.ts
import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,

  // Adjust in production
  tracesSampleRate: process.env.NODE_ENV === "production" ? 0.2 : 1.0, // 20% of transactions in prod
  replaysSessionSampleRate: 0.1,       // 10% of all sessions
  replaysOnErrorSampleRate: 1.0,       // 100% of sessions with errors

  // Optional: Add release for version tracking
  release: process.env.NEXT_PUBLIC_VERCEL_GIT_COMMIT_SHA || "local",

  environment: process.env.NODE_ENV,
  debug: process.env.NODE_ENV === "development",

  // Optional: ignore common noise
  ignoreErrors: [
    "Non-Error promise rejection",
    "ResizeObserver loop limit exceeded",
  ],
});