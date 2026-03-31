export interface CommandItem {
  label: string;
  command: string;
  description?: string;
}

export interface CommandGroup {
  category: string;
  commands: CommandItem[];
}

export const COMMAND_GROUPS: CommandGroup[] = [
  {
    category: "Development",
    commands: [
      { label: "Start all apps", command: "pnpm dev", description: "Run all apps in dev mode" },
      { label: "Start 10xGrowth", command: "pnpm turbo run dev --filter=10xgrowth-website" },
      { label: "Start SaSarjan", command: "pnpm turbo run dev --filter=sasarjan-website" },
      { label: "Start SevaPremi", command: "pnpm turbo run dev --filter=sevapremi-website" },
      { label: "Start DevTools", command: "pnpm turbo run dev --filter=devtools-website" },
      { label: "Type check all", command: "pnpm check", description: "TypeScript type checking across all packages" },
    ],
  },
  {
    category: "Database",
    commands: [
      { label: "Push schema (dev)", command: "pnpm db:push", description: "Push Drizzle schema to test database" },
      { label: "Push schema (prod)", command: "pnpm db:push:prod", description: "Push Drizzle schema to production database" },
      { label: "Seed database (dev)", command: "pnpm db:seed", description: "Seed test database with apps, profile types, permissions" },
      { label: "Seed database (prod)", command: "pnpm db:seed:prod", description: "Seed production database" },
    ],
  },
  {
    category: "Build",
    commands: [
      { label: "Build all", command: "pnpm build", description: "Production build for all apps" },
      { label: "Build 10xGrowth", command: "pnpm turbo run build --filter=10xgrowth-website" },
      { label: "Build SaSarjan", command: "pnpm turbo run build --filter=sasarjan-website" },
      { label: "Build SevaPremi", command: "pnpm turbo run build --filter=sevapremi-website" },
      { label: "Build DevTools", command: "pnpm turbo run build --filter=devtools-website" },
    ],
  },
  {
    category: "Git & Deploy",
    commands: [
      { label: "Push to fork", command: "git push fork", description: "Push to personal fork (Vercel deploys from here)" },
      { label: "Push to origin", command: "git push origin", description: "Push to org repository" },
      { label: "Pull latest", command: "git pull origin main" },
      { label: "Git status", command: "git status" },
    ],
  },
  {
    category: "Environment Variables",
    commands: [
      { label: "NEXT_PUBLIC_SUPABASE_URL", command: "NEXT_PUBLIC_SUPABASE_URL", description: "Supabase project URL (required)" },
      { label: "NEXT_PUBLIC_SUPABASE_ANON_KEY", command: "NEXT_PUBLIC_SUPABASE_ANON_KEY", description: "Supabase anon key (required)" },
      { label: "DATABASE_URL", command: "DATABASE_URL", description: "PostgreSQL connection string (required)" },
      { label: "RESEND_API_KEY", command: "RESEND_API_KEY", description: "Resend email API key" },
    ],
  },
];
