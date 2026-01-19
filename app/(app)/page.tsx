// app/(app)/page.tsx
import type { Metadata } from "next";
import { Suspense } from "react";
import FeaturedCourses from "@/components/courses/FeaturedCourses";
import Testimonials from "@/components/instructor/Testimonials";
import HeroSection from "@/components/common/HeroSection";

export const metadata: Metadata = {
  title: "LearnHub LMS - Online Learning Platform",
  description: "Discover high-quality courses from expert instructors.",
};

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <Suspense fallback={<div>Loading featured courses...</div>}>
        <FeaturedCourses />
      </Suspense>
      <Suspense fallback={<div>Loading testimonials...</div>}>
        <Testimonials />
      </Suspense>
    </div>
  );
}