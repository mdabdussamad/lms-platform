// components/payment/PaymentSuccessContent.tsx
"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import { useAppDispatch } from "@/hooks/useAppSelector"; // adjust import path if needed
import { showSuccess, showError } from "@/features/ui/uiSlice";
import Link from "next/link";

export default function PaymentSuccessContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const dispatch = useAppDispatch();

  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
  const [message, setMessage] = useState("");
  const [courseId, setCourseId] = useState<string | null>(null);

  useEffect(() => {
    const sessionId = searchParams.get("session_id");
    const courseIdFromParams = searchParams.get("courseId");

    if (!sessionId) {
      setStatus("error");
      setMessage("No payment session found. Please try again or contact support.");
      dispatch(showError("Invalid payment session"));
      return;
    }

    if (courseIdFromParams) {
      setCourseId(courseIdFromParams);
    }

    // Optional: Verify payment status from your backend
    const verifyPayment = async () => {
      try {
        const res = await fetch(`/api/stripe/verify-payment?session_id=${sessionId}`, {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        });

        const data = await res.json();

        if (!res.ok || !data.success) {
          throw new Error(data.error || "Payment verification failed");
        }

        setStatus("success");
        setMessage(data.message || "Your payment was successful! You are now enrolled in the course.");
        dispatch(showSuccess("Payment successful!"));

        // Optional: Redirect to course after 5 seconds
        setTimeout(() => {
          if (courseIdFromParams) {
            router.push(`/learn/${courseIdFromParams}`);
          }
        }, 5000);
      } catch (err: any) {
        console.error(err);
        setStatus("error");
        setMessage(err.message || "Something went wrong while verifying your payment.");
        dispatch(showError(err.message || "Payment verification failed"));
      }
    };

    verifyPayment();
  }, [searchParams, router, dispatch]);

  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4 py-12">
      <Card className="w-full max-w-lg border-2 shadow-xl">
        <CardHeader className="text-center pb-2">
          {status === "loading" && (
            <div className="flex flex-col items-center gap-4">
              <Loader2 className="h-12 w-12 animate-spin text-primary" />
              <CardTitle className="text-2xl">Verifying your payment...</CardTitle>
              <CardDescription>Please wait a moment</CardDescription>
            </div>
          )}

          {status === "success" && (
            <div className="flex flex-col items-center gap-4">
              <CheckCircle2 className="h-16 w-16 text-green-500" />
              <CardTitle className="text-3xl font-bold text-green-600">Payment Successful!</CardTitle>
            </div>
          )}

          {status === "error" && (
            <div className="flex flex-col items-center gap-4">
              <AlertCircle className="h-16 w-16 text-red-500" />
              <CardTitle className="text-3xl font-bold text-red-600">Payment Issue</CardTitle>
            </div>
          )}
        </CardHeader>

        <CardContent className="text-center space-y-6">
          {status === "loading" && (
            <p className="text-muted-foreground">
              We are confirming your payment and enrolling you in the course.
              <br />
              This should only take a few seconds...
            </p>
          )}

          {status === "success" && (
            <>
              <p className="text-lg font-medium">{message}</p>
              {courseId && (
                <div className="pt-4">
                  <p className="text-muted-foreground mb-4">
                    Redirecting you to the course in a few seconds...
                  </p>
                  <Button asChild size="lg" className="w-full sm:w-auto">
                    <Link href={`/learn/${courseId}`}>
                      Go to Course Now
                    </Link>
                  </Button>
                </div>
              )}
            </>
          )}

          {status === "error" && (
            <>
              <p className="text-lg text-muted-foreground">{message}</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Button variant="outline" asChild>
                  <Link href="/courses">Browse Courses</Link>
                </Button>
                <Button variant="default" asChild>
                  <Link href="/support">Contact Support</Link>
                </Button>
              </div>
            </>
          )}
        </CardContent>

        <CardFooter className="flex justify-center border-t pt-6 text-sm text-muted-foreground">
          Thank you for choosing LearnHub LMS
        </CardFooter>
      </Card>
    </div>
  );
}