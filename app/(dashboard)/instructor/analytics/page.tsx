// app/(dashboard)/instructor/analytics/page.tsx
import type { Metadata, Viewport } from "next";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import InstructorEarnings from "@/components/instructor/InstructorEarnings";

export const metadata: Metadata = {
  title: "Earnings & Analytics | Instructor - LearnHub LMS",
  description: "Track your course earnings, student count, and revenue trends.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function InstructorAnalyticsPage() {
  return (
    <DashboardLayout
      title="Earnings & Analytics"
      description="Monitor your revenue, student engagement, and course performance."
    >
      <InstructorEarnings />
    </DashboardLayout>
  );
}