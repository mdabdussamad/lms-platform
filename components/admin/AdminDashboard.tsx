// components/admin/AdminDashboard.tsx
"use client";

import { useEffect, useState } from "react";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import DashboardLayout from "@/components/layout/dashboard-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, BookOpen, DollarSign, TrendingUp, AlertCircle, Settings } from "lucide-react";
import Link from "next/link";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Skeleton } from "@/components/ui/skeleton";

interface Stats {
  totalUsers: number;
  totalCourses: number;
  totalEnrollments: number;
  pendingCourses: number;
  chartData: { month: string; revenue: number }[];
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchStats() {
      try {
        const session = await getServerSession(authOptions);
        if (!session || session.user.role !== "ADMIN") {
          window.location.href = "/";
          return;
        }

        const [totalUsers, totalCourses, totalEnrollments, pendingCourses, revenueData] = await Promise.all([
          prisma.user.count(),
          prisma.course.count(),
          prisma.enrollment.count(),
          prisma.course.count({ where: { published: false } }),
          prisma.enrollment.groupBy({
            by: ["enrolledAt"],
            _sum: { pricePaid: true },
            orderBy: { enrolledAt: "desc" },
            take: 6,
          }),
        ]);

        const chartData = revenueData.map((item) => ({
          month: new Date(item.enrolledAt).toLocaleString("default", { month: "short" }),
          revenue: item._sum.pricePaid || 0,
        }));

        setStats({ totalUsers, totalCourses, totalEnrollments, pendingCourses, chartData });
      } catch (err: any) {
        setError(err.message || "Failed to load dashboard data");
      } finally {
        setLoading(false);
      }
    }

    fetchStats();
  }, []);

  if (loading) {
    return (
      <DashboardLayout>
        <div className="container mx-auto py-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-32 w-full rounded-xl" />
            ))}
          </div>
          <Skeleton className="h-96 w-full rounded-xl" />
        </div>
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout>
        <div className="container mx-auto py-8">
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
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="container mx-auto py-6 md:py-8 px-4 md:px-6 space-y-6 md:space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Admin Dashboard</h1>
            <p className="text-muted-foreground text-sm md:text-base mt-1">
              Platform overview & management
            </p>
          </div>
          <Button asChild size="sm" variant="outline">
            <Link href="/dashboard/settings">
              <Settings className="mr-2 h-4 w-4" />
              Settings
            </Link>
          </Button>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          <StatCard
            title="Total Users"
            value={stats!.totalUsers.toLocaleString()}
            icon={<Users className="h-5 w-5 text-blue-600" />}
            bgColor="bg-blue-50 dark:bg-blue-950"
          />
          <StatCard
            title="Total Courses"
            value={stats!.totalCourses.toLocaleString()}
            icon={<BookOpen className="h-5 w-5 text-green-600" />}
            bgColor="bg-green-50 dark:bg-green-950"
          />
          <StatCard
            title="Enrollments"
            value={stats!.totalEnrollments.toLocaleString()}
            icon={<DollarSign className="h-5 w-5 text-purple-600" />}
            bgColor="bg-purple-50 dark:bg-purple-950"
          />
          <StatCard
            title="Pending Courses"
            value={stats!.pendingCourses.toLocaleString()}
            icon={<AlertCircle className="h-5 w-5 text-amber-600" />}
            bgColor="bg-amber-50 dark:bg-amber-950"
          />
        </div>

        {/* Revenue Chart */}
        <Card className="border-none shadow-lg">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Revenue Trend</CardTitle>
                <CardDescription>Last 6 months</CardDescription>
              </div>
              <TrendingUp className="h-5 w-5 text-green-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stats!.chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} tickFormatter={(value) => `$${value}`} />
                  <Tooltip
                    formatter={(value) => [`$${value}`, "Revenue"]}
                    labelStyle={{ fontWeight: "bold" }}
                    contentStyle={{ borderRadius: "8px", border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}
                  />
                  <Bar dataKey="revenue" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          <ActionCard
            title="Manage Users"
            description="View and manage all platform users"
            href="/dashboard/admin/users"
            icon={<Users className="h-6 w-6 text-blue-600" />}
            color="bg-blue-50 dark:bg-blue-950 hover:bg-blue-100 dark:hover:bg-blue-900"
          />
          <ActionCard
            title="Review Courses"
            description={`Pending: ${stats!.pendingCourses}`}
            href="/dashboard/admin/courses"
            icon={<BookOpen className="h-6 w-6 text-green-600" />}
            color="bg-green-50 dark:bg-green-950 hover:bg-green-100 dark:hover:bg-green-900"
          />
          <ActionCard
            title="Platform Settings"
            description="Configure global settings & policies"
            href="/dashboard/settings"
            icon={<Settings className="h-6 w-6 text-purple-600" />}
            color="bg-purple-50 dark:bg-purple-950 hover:bg-purple-100 dark:hover:bg-purple-900"
          />
        </div>
      </div>
    </DashboardLayout>
  );
}

// Reusable Stat Card
function StatCard({
  title,
  value,
  icon,
  bgColor,
}: {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  bgColor: string;
}) {
  return (
    <Card className={`${bgColor} border-none shadow-sm hover:shadow transition-shadow`}>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <div className="text-2xl md:text-3xl font-bold">{value}</div>
      </CardContent>
    </Card>
  );
}

// Reusable Action Card
function ActionCard({
  title,
  description,
  href,
  icon,
  color,
}: {
  title: string;
  description: string;
  href: string;
  icon: React.ReactNode;
  color: string;
}) {
  return (
    <Card className={`${color} border-none shadow-sm hover:shadow-md transition-all`}>
      <CardHeader>
        <CardTitle className="flex items-center gap-3 text-lg">
          {icon}
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <p className="text-sm text-muted-foreground mb-4">{description}</p>
        <Button asChild variant="outline" className="w-full">
          <Link href={href}>Go to {title}</Link>
        </Button>
      </CardContent>
    </Card>
  );
}