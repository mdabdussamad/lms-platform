// app/providers.tsx
"use client";

import { Provider } from "react-redux";
import { store } from "@/store/store";
import { ThemeProvider } from "next-themes";
import { SessionProvider } from "next-auth/react";
import { useEffect, useState } from "react";

export function Providers({ children, session }: { children: React.ReactNode; session?: any }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div style={{ 
        visibility: 'hidden', 
        height: '100vh', 
        width: '100vw' 
      }}>
        <SessionProvider session={session}>
          <Provider store={store}>
            {children}
          </Provider>
        </SessionProvider>
      </div>
    );
  }

  return (
    <SessionProvider session={session}>
      <Provider store={store}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </Provider>
    </SessionProvider>
  );
}
