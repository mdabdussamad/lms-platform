// app/(app)/payment/success/page.tsx
import { Suspense } from "react";
import PaymentSuccessContent from "@/components/payment/PaymentSuccessContent";
import { Loader2 } from "lucide-react";

export const metadata = {
  title: "Payment Success | LearnHub LMS",
  description: "Your payment was successful and enrollment is complete.",
};

export default function PaymentSuccessPage() {
  return (
    <Suspense fallback={
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin mx-auto mb-4" />
          <p>Verifying your payment...</p>
        </div>
      </div>
    }>
      <PaymentSuccessContent />
    </Suspense>
  );
}