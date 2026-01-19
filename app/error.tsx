// app/error.tsx
"use client";

import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";
import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background px-4">
      <div className="max-w-md w-full text-center space-y-6">
        <Alert variant="destructive">
          <AlertCircle className="h-5 w-5" />
          <AlertTitle>Something went wrong!</AlertTitle>
          <AlertDescription className="mt-2">
            {error.message || "An unexpected error occurred."}
          </AlertDescription>
        </Alert>

        <div className="space-y-4">
          <Button onClick={() => reset()} variant="outline" className="w-full">
            Try again
          </Button>
          <Button asChild variant="default" className="w-full">
            <a href="/">Go to Homepage</a>
          </Button>
        </div>
      </div>
    </div>
  );
}