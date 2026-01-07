// // components/courses/BuyCourseButton.tsx - For Live course purchase button
// "use client";

// import { Button } from "@/components/ui/button";
// import { useRouter } from "next/navigation";

// interface BuyCourseButtonProps {
//   courseId: string;
//   price: number;
// }

// export default function BuyCourseButton({
//   courseId,
//   price,
// }: BuyCourseButtonProps) {
//   const router = useRouter();

//     // Handle Live checkout process
//     const handleCheckout = async () => {
//       try {
//         const res = await fetch("/api/stripe/checkout", {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({ courseId }),
//         });

//         const data = await res.json();

//         if (!res.ok) {
//           console.error("Stripe API error:", data);
//           alert(`Checkout failed: ${data.error || "Unknown error"}`);
//           return;
//         }

//         if (data.url) {
//           window.location.href = data.url;
//         } else {
//           console.error("No URL returned:", data);
//           alert("No checkout URL received");
//         }
//       } catch (error) {
//         console.error("Checkout error:", error);
//         alert("Network error. Check console.");
//       }
//     };  

//   if (price === 0) {
//     return null; // Free courses handled elsewhere
//   }

//   return (
//     <Button size="lg" className="w-full" onClick={handleCheckout}>
//       Buy Now & Enroll - ${price.toFixed(2)}
//     </Button>
//   );
// }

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