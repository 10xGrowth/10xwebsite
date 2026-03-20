'use client';

import { Providers } from "@platform/ui";
import { AppConfigProvider } from "@platform/config";
import { appConfig } from "@/config";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <AppConfigProvider config={appConfig}>
      <Providers>{children}</Providers>
    </AppConfigProvider>
  );
}
