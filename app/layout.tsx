// app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Providers } from "./providers";
import "./globals.css";
import { Toaster } from "sonner";
import { UploadThingProvider } from "@/providers/UploadThingProvider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "LearnHub LMS - Online Learning Platform",
  description: "A modern Multi-vendor Learning Management System",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className={inter.className}>
        <Providers>
          <UploadThingProvider>{children}</UploadThingProvider>
          <Toaster richColors position="top-right" />
        </Providers>
      </body>
    </html>
  );
}
