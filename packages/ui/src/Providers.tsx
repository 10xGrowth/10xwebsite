'use client';

import { useEffect } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "./components/tooltip";
import { Toaster } from "./components/toaster";
import { queryClient } from "./queryClient";
import { usePathname } from "next/navigation";
import { AuthSyncProvider, AuthProvider } from "@platform/auth";

function ScrollToTop() {
  const pathname = usePathname();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <ScrollToTop />
          <AuthSyncProvider>
            {children}
          </AuthSyncProvider>
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}
