// components/admin/PendingCoursesCard.tsx
"use client"
import { Badge } from "@/components/ui/badge";
import { AlertCircle } from "lucide-react";

export function PendingCoursesCard({ count }: { count: number }) {
  if (count === 0) return null;
  return (
    <div className="flex items-center gap-2 mt-2">
      <AlertCircle className="h-4 w-4 text-amber-500" />
      <Badge variant="secondary">{count} pending approval</Badge>
    </div>
  );
}