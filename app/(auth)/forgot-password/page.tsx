// app/(auth)/forgot-password/page.tsx
import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import ForgotPasswordForm from "@/components/auth/ForgotPasswordForm";

// Correct metadata (NO viewport here)
export const metadata: Metadata = {
  title: "Forgot Password | LearnHub LMS",
  description: "Enter your email to receive a password reset link.",
};

// Separate viewport export (this removes the "Unsupported viewport" warning)
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function ForgotPasswordPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Forgot Password</h1>
          <p className="text-gray-600 mt-2">
            Enter your email to receive a password reset link
          </p>
        </div>

        <Suspense
          fallback={
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-gray-600">Loading form...</p>
            </div>
          }
        >
          <ForgotPasswordForm />
        </Suspense>

        <p className="text-center text-sm text-gray-500 mt-8">
          Remember your password?{" "}
          <a href="/login" className="font-medium text-primary hover:underline">
            Sign in
          </a>
        </p>
      </div>
    </div>
  );
}