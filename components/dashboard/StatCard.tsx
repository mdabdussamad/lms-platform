// components/dashboard/StatCard.tsx
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  description?: string;
  trend?: "up" | "down" | "neutral";
  trendValue?: string;
  className?: string;
  variant?: "default" | "success" | "warning" | "danger";
}

export default function StatCard({
  title,
  value,
  icon,
  description,
  trend,
  trendValue,
  className,
  variant = "default",
}: StatCardProps) {
  const variantStyles = {
    default: "bg-white dark:bg-slate-800 border-gray-200 dark:border-gray-700",
    success: "bg-green-50 dark:bg-green-950/30 border-green-200 dark:border-green-800",
    warning: "bg-yellow-50 dark:bg-yellow-950/30 border-yellow-200 dark:border-yellow-800",
    danger: "bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-800",
  };

  const trendColor = {
    up: "text-green-600 dark:text-green-400",
    down: "text-red-600 dark:text-red-400",
    neutral: "text-gray-500 dark:text-gray-400",
  };

  return (
    <Card className={cn(
      "border shadow-sm hover:shadow-md transition-all duration-200",
      variantStyles[variant],
      className
    )}>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
          {title}
        </CardTitle>
        <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
          {icon}
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
          {value}
        </div>

        {description && (
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            {description}
          </p>
        )}

        {trend && trendValue && (
          <div className={cn("mt-3 flex items-center text-xs font-medium", trendColor[trend])}>
            {trend === "up" ? (
              <span>↑ {trendValue}</span>
            ) : trend === "down" ? (
              <span>↓ {trendValue}</span>
            ) : (
              <span>→ {trendValue}</span>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}