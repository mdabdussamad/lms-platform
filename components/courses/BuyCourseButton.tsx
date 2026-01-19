// components/courses/BuyCourseButton.tsx - For Test enrollment handling
"use client";

import { Button } from "@/components/ui/button";

interface BuyCourseButtonProps {
  courseId: string;
  price: number;
}

export default function BuyCourseButton({ courseId, price }: BuyCourseButtonProps) {
  const handleEnroll = async () => {
    try {
      const res = await fetch("/api/enrollments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ courseId }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.error || "Enrollment failed");
        return;
      }

      alert("Enrolled successfully!");
      window.location.href = `/learn/${courseId}`;
    } catch (error) {
      alert("Network error. Try again.");
    }
  };

  if (price === 0) return null;

  return (
    <Button size="lg" className="w-full" onClick={handleEnroll}>
      Enroll Now - ${price.toFixed(2)}
    </Button>
  );
}
