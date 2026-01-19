// components/common/Navbar.tsx
"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import {
  Moon,
  Sun,
  Menu,
  LogIn,
  UserPlus,
  LogOut,
  LayoutDashboard,
  ChevronDown,
} from "lucide-react";
import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useSession, signOut } from "next-auth/react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import NotificationBell from "@/components/notifications/NotificationBell";

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const { data: session } = useSession();
  const [open, setOpen] = useState(false);

  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");

  // Get user initials
  const getInitials = (name?: string | null) => {
    if (!name) return "UN";
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <nav className="bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-gray-800 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-primary flex items-center gap-2">
          <img src="/logo.png" alt="Logo" className="h-8 w-8" />
          LearnHub LMS
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">
          <Link
            href="/courses"
            className="text-gray-600 dark:text-gray-300 hover:text-primary transition-colors"
          >
            Courses
          </Link>
          <Link
            href="/about"
            className="text-gray-600 dark:text-gray-300 hover:text-primary transition-colors"
          >
            About
          </Link>
          <Link
            href="/contact"
            className="text-gray-600 dark:text-gray-300 hover:text-primary transition-colors"
          >
            Contact
          </Link>

          {/* Theme Toggle */}
          <Button variant="ghost" size="icon" onClick={toggleTheme}>
            {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>

          {/* Notification Bell */}
          <NotificationBell />

          {/* Auth Section */}
          {session ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  className="relative h-10 w-10 rounded-full bg-primary/10 hover:bg-primary/20 border-2 border-primary/20"
                >
                  <span className="font-bold text-lg">{getInitials(session.user?.name)}</span>
                  <ChevronDown className="h-4 w-4 ml-1 absolute right-2 top-1/2 -translate-y-1/2 opacity-70" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end">
                <div className="flex items-center gap-3 p-3 pb-2 border-b">
                  <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="font-bold text-lg text-primary">
                      {getInitials(session.user?.name)}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm truncate">
                      {session.user?.name || session.user?.email}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">{session.user?.email}</p>
                  </div>
                </div>
                <DropdownMenuItem asChild>
                  <Link
                    href={
                      session?.user?.role === "ADMIN"
                        ? "/admin"
                        : session?.user?.role === "INSTRUCTOR"
                        ? "/instructor"
                        : "/student"
                    }
                    className="flex items-center gap-2 w-full"
                  >
                    <LayoutDashboard className="h-4 w-4" />
                    Dashboard
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => signOut({ callbackUrl: "/" })}
                  className="flex items-center gap-2 text-destructive hover:text-destructive focus:text-destructive"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="flex gap-3">
              <Button variant="outline" asChild>
                <Link href="/login">
                  <LogIn className="mr-2 h-4 w-4" />
                  Login
                </Link>
              </Button>
              <Button asChild>
                <Link href="/register">
                  <UserPlus className="mr-2 h-4 w-4" />
                  Sign Up
                </Link>
              </Button>
            </div>
          )}
        </div>

        {/* Mobile Menu */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon">
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[300px] sm:w-[400px]">
            <div className="flex flex-col gap-6 mt-8">
              <Link href="/courses" className="text-lg" onClick={() => setOpen(false)}>
                Courses
              </Link>
              <Link href="/about" className="text-lg" onClick={() => setOpen(false)}>
                About
              </Link>
              <Link href="/contact" className="text-lg" onClick={() => setOpen(false)}>
                Contact
              </Link>

              {/* Theme Toggle (Mobile) */}
              <Button variant="ghost" size="icon" onClick={toggleTheme} className="self-start">
                {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </Button>

              {/* Notification Bell (Mobile) */}
              <NotificationBell />

              {/* Auth Section (Mobile) */}
              {session ? (
                <div className="flex flex-col gap-4 pt-4 border-t">
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-muted">
                    <div className="h-12 w-12 rounded-full bg-primary flex items-center justify-center">
                      <span className="font-bold text-xl text-primary-foreground">
                        {getInitials(session.user?.name)}
                      </span>
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-lg">
                        {session.user?.name || session.user?.email}
                      </p>
                      <p className="text-sm text-muted-foreground">{session.user?.email}</p>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setOpen(false);
                      signOut({ callbackUrl: "/" });
                    }}
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    Logout
                  </Button>
                  <Button
                    asChild
                    className="bg-primary hover:bg-primary/90"
                    onClick={() => setOpen(false)}
                  >
                    <Link
                      href={
                        session?.user?.role === "ADMIN"
                          ? "/admin"
                          : session?.user?.role === "INSTRUCTOR"
                          ? "/instructor"
                          : "/student"
                      }
                    >
                      <LayoutDashboard className="mr-2 h-4 w-4" />
                      Go to Dashboard
                    </Link>
                  </Button>
                </div>
              ) : (
                <div className="flex flex-col gap-4 pt-4 border-t">
                  <Button variant="outline" asChild onClick={() => setOpen(false)}>
                    <Link href="/login">
                      <LogIn className="mr-2 h-4 w-4" />
                      Login
                    </Link>
                  </Button>
                  <Button asChild onClick={() => setOpen(false)}>
                    <Link href="/register">
                      <UserPlus className="mr-2 h-4 w-4" />
                      Sign Up
                    </Link>
                  </Button>
                </div>
              )}
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
}