// app/layout.tsx
import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { GeistSans } from "geist/font/sans";
import clsx from "clsx";

import { Providers } from "./providers";
import "./globals.css";
import { Toaster } from "sonner";
import { UploadThingProvider } from "@/providers/UploadThingProvider";
import NotificationBell from "@/components/layout/NotificationBell";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";

// Fonts
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

// Root metadata (base for all pages)
export const metadata: Metadata = {
  title: {
    default: "LearnHub LMS - Online Learning Platform",
    template: "%s | LearnHub LMS", // pages can override with their title
  },
  description: "A modern multi-vendor Learning Management System with expert-led courses, AI tutor, certificates & more.",
  keywords: ["online learning", "courses", "education", "LMS", "e-learning", "certificates"],
  authors: [{ name: "Md", url: "https://yourwebsite.com" }], // Updated with your name
  creator: "Md",
  publisher: "LearnHub LMS",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "https://localhost:3000"),
  openGraph: {
    title: "LearnHub LMS",
    description: "Master new skills with expert instructors and AI-powered learning.",
    url: "/",
    siteName: "LearnHub LMS",
    images: [
      {
        url: "/og-image.jpg", // Add real 1200x630 image in /public/
        width: 1200,
        height: 630,
        alt: "LearnHub LMS Platform",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "LearnHub LMS",
    description: "Modern multi-vendor online learning platform.",
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png", // optional: add 180x180 PNG
  }, 
};

// Viewport (separate export - recommended by Next.js)
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "white" },
    { media: "(prefers-color-scheme: dark)", color: "#0f172a" }, // slate-900
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={clsx(inter.variable, GeistSans.className)}>
      <head>
        {/* Preconnect to important domains for faster loading */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={inter.className}>
        <Providers>
          <UploadThingProvider>          
            {children}         
            </UploadThingProvider>
          <Toaster richColors position="top-right" />
          {/* Global notification bell (can be moved to Header/Navbar if preferred) */}
          <NotificationBell />
        </Providers>
      </body>
    </html>
  );
}