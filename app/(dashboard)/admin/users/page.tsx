// app/(dashboard)/admin/users/page.tsx
import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import UsersTable from "@/components/admin/UsersTable";

export const metadata: Metadata = {
  title: "Users Management | Admin - LearnHub LMS",
  description: "Manage all users - change roles, activate/deactivate, view activity.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function AdminUsersPage() {
  return (
    <DashboardLayout
      title="Users Management"
      description="View, edit roles, manage status, and monitor all platform users."
    >
      <Suspense
        fallback={
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-gray-600 dark:text-gray-400">Loading users...</p>
          </div>
        }
      >
        <UsersTable />
      </Suspense>
    </DashboardLayout>
  );
}