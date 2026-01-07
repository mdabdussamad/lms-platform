// components/courses/enroll-button.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { 
  ShoppingCart, 
  CreditCard, 
  Lock, 
  Check, 
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert";
import { toast } from "sonner";

interface EnrollButtonProps {
  courseId: string;
  courseTitle: string;
  price: number;
  isEnrolled: boolean;
  isPublished: boolean;
  className?: string;
  variant?: "default" | "outline" | "secondary" | "ghost" | "link" | "destructive";
  size?: "default" | "sm" | "lg" | "icon";
  showPrice?: boolean;
}

export default function EnrollButton({
  courseId,
  courseTitle,
  price,
  isEnrolled,
  isPublished,
  className,
  variant = "default",
  size = "default",
  showPrice = true,
}: EnrollButtonProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<"card" | "paypal" | null>(null);
  
  const { data: session, status } = useSession();
  const router = useRouter();

  const formatPrice = (price: number) => {
    return price === 0 ? "Free" : `$${price.toFixed(2)}`;
  };

  const handleEnroll = async () => {
    if (status === "loading") {
      toast.loading("Checking authentication...", {
        description: "Please wait",
      });
      return;
    }

    if (!session) {
      router.push(`/auth/signin?callbackUrl=/courses/${courseId}`);
      return;
    }

    if (isEnrolled) {
      router.push(`/learn/${courseId}`);
      return;
    }

    if (!isPublished) {
      toast.error("Course not available", {
        description: "This course is not published yet.",
      });
      return;
    }

    // For free courses, enroll directly
    if (price === 0) {
      await enrollCourse();
      return;
    }

    // For paid courses, open payment dialog
    setIsDialogOpen(true);
  };

  const enrollCourse = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(`/api/courses/${courseId}/enroll`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to enroll");
      }

      const data = await response.json();
      
      toast.success("Successfully enrolled!", {
        description: `You are now enrolled in "${courseTitle}"`,
      });

      // Redirect to learning page
      router.push(`/learn/${courseId}`);
      router.refresh();
    } catch (error: any) {
      toast.error("Enrollment failed", {
        description: error.message || "Something went wrong",
      });
    } finally {
      setIsLoading(false);
      setIsDialogOpen(false);
    }
  };

  const handlePayment = async () => {
    if (!paymentMethod) {
      toast.error("Select payment method", {
        description: "Please choose a payment method to continue",
      });
      return;
    }

    setIsLoading(true);
    
    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // After "payment", enroll the user
      await enrollCourse();
      
    } catch (error) {
      toast.error("Payment failed", {
        description: "Please try again or use a different payment method",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const getButtonText = () => {
    if (isEnrolled) {
      return "Continue Learning";
    }
    
    if (price === 0) {
      return "Enroll for Free";
    }
    
    return showPrice ? `Enroll Now - ${formatPrice(price)}` : "Enroll Now";
  };

  const getButtonIcon = () => {
    if (isLoading) {
      return <Loader2 className="h-4 w-4 animate-spin" />;
    }
    
    if (isEnrolled) {
      return <Check className="h-4 w-4" />;
    }
    
    return price > 0 ? <ShoppingCart className="h-4 w-4" /> : <Lock className="h-4 w-4" />;
  };

  return (
    <>
      <Button
        onClick={handleEnroll}
        variant={variant}
        size={size}
        disabled={isLoading || (!isPublished && !isEnrolled)}
        className={className}
      >
        {getButtonIcon()}
        <span className="ml-2">{getButtonText()}</span>
      </Button>

      {/* Payment Dialog for Paid Courses */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Complete Your Enrollment</DialogTitle>
            <DialogDescription>
              You're about to enroll in "{courseTitle}" for {formatPrice(price)}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            {/* Course Summary */}
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
              <div className="flex justify-between items-center">
                <span className="font-medium">Course Price</span>
                <span className="text-2xl font-bold text-green-600">
                  {formatPrice(price)}
                </span>
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                Includes lifetime access, certificate, and all future updates
              </div>
            </div>

            {/* Payment Methods */}
            <div className="space-y-3">
              <h3 className="font-medium">Select Payment Method</h3>
              
              <Button
                type="button"
                variant={paymentMethod === "card" ? "default" : "outline"}
                className="w-full justify-start"
                onClick={() => setPaymentMethod("card")}
              >
                <CreditCard className="mr-2 h-5 w-5" />
                Credit/Debit Card
              </Button>
              
              <Button
                type="button"
                variant={paymentMethod === "paypal" ? "default" : "outline"}
                className="w-full justify-start"
                onClick={() => setPaymentMethod("paypal")}
              >
                <div className="mr-2 h-5 w-5 flex items-center justify-center font-bold text-blue-600">
                  PP
                </div>
                PayPal
              </Button>
            </div>

            {/* Guarantee */}
            <Alert className="bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
              <Check className="h-4 w-4" />
              <AlertTitle>30-Day Money-Back Guarantee</AlertTitle>
              <AlertDescription>
                If you're not satisfied, get a full refund within 30 days.
              </AlertDescription>
            </Alert>
          </div>

          <DialogFooter className="flex flex-col sm:flex-row gap-2">
            <Button
              variant="outline"
              onClick={() => setIsDialogOpen(false)}
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button
              onClick={handlePayment}
              disabled={isLoading || !paymentMethod}
              className="flex-1"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Processing...
                </>
              ) : (
                `Pay ${formatPrice(price)}`
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}