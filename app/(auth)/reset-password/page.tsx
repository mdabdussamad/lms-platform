// app/(auth)/reset-password/page.tsx
import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import ResetPasswordForm from "@/components/auth/ResetPasswordForm";

// ── Correct metadata export (NO viewport here)
export const metadata: Metadata = {
  title: "Reset Password | LearnHub LMS",
  description: "Reset your password to regain access to your account.",
};

// ── Separate viewport export (this removes the warning)
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  // Add any other viewport settings you had previously (e.g. themeColor, colorScheme)
};

export default function ResetPasswordPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <div className="w-full max-w-md p-8 bg-white rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-900">
          Reset Password
        </h1>

        <Suspense
          fallback={
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-gray-600">Loading reset form...</p>
            </div>
          }
        >
          <ResetPasswordForm />
        </Suspense>

        <p className="text-center text-sm text-gray-500 mt-8">
          <a href="/login" className="text-primary hover:underline">
            Back to Login
          </a>
        </p>
      </div>
    </div>
  );
}