'use client';

import { Settings } from "lucide-react";

export function SettingsContent() {
  return (
    <div className="p-6 max-w-3xl">
      <h2 className="text-2xl font-bold text-foreground">Settings</h2>
      <p className="text-sm text-muted-foreground mt-1">App preferences and account settings.</p>

      <div className="mt-16 flex flex-col items-center justify-center text-center gap-4">
        <div className="p-5 rounded-full bg-primary/5 border border-primary/10">
          <Settings className="w-10 h-10 text-primary/40" />
        </div>
        <h3 className="text-lg font-semibold text-foreground">Coming soon</h3>
        <p className="text-sm text-muted-foreground max-w-xs">
          Notification preferences, privacy controls, and more — launching shortly.
        </p>
      </div>
    </div>
  );
}
