// app/(auth)/layout.tsx
import type { Metadata } from "next";
import { Providers } from "../providers";
import { Toaster } from "@/components/ui/sonner";
import { cn } from "@/lib/utils";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Providers>
      <div className="min-h-screen bg-background antialiased scroll-smooth">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <Toaster />
      </div>
    </Providers>
  )}