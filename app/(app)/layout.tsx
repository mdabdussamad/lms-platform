// app/(app)/layout.tsx
import { Providers } from "../providers";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import { Toaster } from "@/components/ui/sonner";
import { cn } from "@/lib/utils";


export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    // <html lang="en" suppressHydrationWarning={true} className="scroll-smooth">
    // <body className={cn("min-h-screen bg-background antialiased")}>
    <Providers>
      <div className="min-h-screen bg-background antialiased scroll-smooth">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <Toaster />
      </div>
    </Providers>
    // </body>
    // </html>
  );
}
