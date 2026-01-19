// components/layout/sidebar.tsx
"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  LayoutDashboard,
  BookOpen,
  Users,
  Settings,
  GraduationCap,
  BarChart,
  Video,
} from "lucide-react";
import { useSession } from "next-auth/react";

const studentNav = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Browse Courses", href: "/courses", icon: BookOpen },
  { name: "My Courses", href: "/my-courses", icon: GraduationCap },
];

const instructorNav = [
  { name: "Dashboard", href: "/instructor", icon: LayoutDashboard },
  { name: "My Courses", href: "/instructor/courses", icon: BookOpen },
  { name: "Create Course", href: "/instructor/courses/new", icon: Video },
  { name: "Analytics", href: "/instructor/analytics", icon: BarChart },
];

const adminNav = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { name: "Users", href: "/admin/users", icon: Users },
  { name: "Courses", href: "/admin/courses", icon: BookOpen },
  { name: "Analytics", href: "/admin/analytics", icon: BarChart },
  { name: "Settings", href: "/admin/settings", icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { data: session } = useSession();

  const getNavItems = () => {
    if (!session?.user?.role) return studentNav;

    switch (session.user.role) {
      case "INSTRUCTOR":
        return instructorNav;
      case "ADMIN":
        return adminNav;
      default:
        return studentNav;
    }
  };

  return (
    <aside className="w-64 border-r bg-background">
      <div className="p-6">
        <h2 className="text-lg font-semibold">LMS Platform</h2>
      </div>
      <nav className="space-y-1 p-4">
        {getNavItems().map((item) => (
          <Link key={item.href} href={item.href}>
            <Button
              variant={pathname === item.href ? "secondary" : "ghost"}
              className="w-full justify-start"
            >
              <item.icon className="mr-2 h-4 w-4" />
              {item.name}
            </Button>
          </Link>
        ))}
      </nav>
    </aside>
  );
}
