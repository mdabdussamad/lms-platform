// sentry.server.config.ts
import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,

  tracesSampleRate: process.env.NODE_ENV === "production" ? 0.2 : 1.0,

  // Release for error grouping
  release: process.env.NEXT_PUBLIC_VERCEL_GIT_COMMIT_SHA || "local",

  environment: process.env.NODE_ENV,
});