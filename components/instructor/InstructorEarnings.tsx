// components/instructor/InstructorEarnings.tsx
"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, Users, Percent, Loader2 } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "../ui/button";

interface EarningsStats {
  totalEarnings: number;
  totalStudents: number;
}

export default function InstructorEarnings() {
  const [stats, setStats] = useState<EarningsStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchEarnings() {
      try {
        const response = await fetch("/api/instructor/earnings", {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        });

        if (!response.ok) {
          throw new Error("Failed to fetch earnings data");
        }

        const data = await response.json();
        setStats({
          totalEarnings: data.totalEarnings || 0,
          totalStudents: data.totalStudents || 0,
        });
      } catch (err: any) {
        setError(err.message || "Failed to load earnings data");
      } finally {
        setLoading(false);
      }
    }

    fetchEarnings();
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="h-32 w-full rounded-xl" />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <Card className="border-destructive">
        <CardHeader>
          <CardTitle className="text-destructive">Error</CardTitle>
        </CardHeader>
        <CardContent>
          <p>{error}</p>
          <Button variant="outline" onClick={() => window.location.reload()}>
            Retry
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Total Earnings */}
      <Card className="border-none shadow-lg hover:shadow-xl transition-shadow">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">Total Earnings</CardTitle>
          <DollarSign className="h-5 w-5 text-green-600" />
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-green-600">
            ${stats!.totalEarnings.toFixed(2)}
          </div>
          <p className="text-sm text-muted-foreground mt-1">
            Your 80% share of all paid enrollments
          </p>
        </CardContent>
      </Card>

      {/* Paid Students */}
      <Card className="border-none shadow-lg hover:shadow-xl transition-shadow">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">Paid Students</CardTitle>
          <Users className="h-5 w-5 text-blue-600" />
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold">{stats!.totalStudents}</div>
          <p className="text-sm text-muted-foreground mt-1">
            Total students who paid for your courses
          </p>
        </CardContent>
      </Card>

      {/* Revenue Split */}
      <Card className="border-none shadow-lg hover:shadow-xl transition-shadow">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">Revenue Split</CardTitle>
          <Percent className="h-5 w-5 text-purple-600" />
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium">You (Instructor)</span>
            <span className="text-lg font-bold text-green-600">80%</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium">Platform</span>
            <span className="text-lg font-bold text-gray-600">20%</span>
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            This is the current revenue share policy
          </p>
        </CardContent>
      </Card>
    </div>
  );
}