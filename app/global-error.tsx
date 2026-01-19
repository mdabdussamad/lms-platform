// app/global-error.tsx
"use client";

import { Button } from "@/components/ui/button";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html>
      <body className="min-h-screen flex flex-col items-center justify-center bg-background px-4">
        <div className="max-w-md w-full text-center space-y-6">
          <h2 className="text-2xl font-bold text-destructive">Something went wrong!</h2>
          <p className="text-muted-foreground">
            {error.message || "A critical error occurred on the server."}
          </p>
          <div className="space-y-4">
            <Button onClick={() => reset()} variant="outline" className="w-full">
              Try again
            </Button>
            <Button asChild variant="default" className="w-full">
              <a href="/">Go to Homepage</a>
            </Button>
          </div>
        </div>
      </body>
    </html>
  );
}