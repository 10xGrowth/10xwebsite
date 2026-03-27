---
title: "Monorepo Setup"
section: "Global Configuration"
order: 0
---

# Monorepo Setup

## Turborepo

The monorepo is orchestrated by **Turborepo** via `turbo.json` at the repo root. Three pipeline tasks are defined:

| Task | dependsOn | Outputs | Cache | Persistent |
|------|-----------|---------|-------|------------|
| `build` | `^build` | `.next/**` | Yes | No |
| `dev` | -- | -- | No | Yes |
| `check` | `^build` | -- | Yes | No |

The `build` task includes an `env` passthrough array so Turbo (and Vercel) correctly hashes these variables for cache keys:

```json
"env": [
  "NEXT_PUBLIC_SUPABASE_URL",
  "NEXT_PUBLIC_SUPABASE_ANON_KEY",
  "DATABASE_URL",
  "RESEND_API_KEY"
]
```

## pnpm Workspace

- **Package manager**: pnpm 9.15.0
- **Workspace config**: `pnpm-workspace.yaml`

```yaml
packages:
  - "apps/*"
  - "packages/*"
```

## Root package.json Scripts

### Development

| Script | Description |
|--------|-------------|
| `pnpm dev` | Start all apps in dev mode |
| `pnpm dev:10x` | Start 10xGrowth only |
| `pnpm dev:sasarjan` | Start SaSarjan only |
| `pnpm dev:sevapremi` | Start SevaPremi only |

### Build

| Script | Description |
|--------|-------------|
| `pnpm build` | Production build (all apps) |
| `pnpm build:10x` | Build 10xGrowth only |
| `pnpm build:sasarjan` | Build SaSarjan only |
| `pnpm build:sevapremi` | Build SevaPremi only |

### Type Checking

| Script | Description |
|--------|-------------|
| `pnpm check` | TypeScript type checking across all packages and apps |

### Database

| Script | Description |
|--------|-------------|
| `pnpm db:push` | Push Drizzle schema to test database |
| `pnpm db:push:prod` | Push Drizzle schema to production database |
| `pnpm db:seed` | Seed test database |
| `pnpm db:seed:prod` | Seed production database |

### Deploy

| Script | Description |
|--------|-------------|
| `pnpm deploy` | Deploy all apps to production |
| `pnpm deploy:10x` | Deploy 10xGrowth to production |
| `pnpm deploy:sasarjan` | Deploy SaSarjan to production |
| `pnpm deploy:sevapremi` | Deploy SevaPremi to production |
| `pnpm deploy:preview` | Deploy all apps to preview |
| `pnpm deploy:10x:preview` | Deploy 10xGrowth to preview |
| `pnpm deploy:sasarjan:preview` | Deploy SaSarjan to preview |
| `pnpm deploy:sevapremi:preview` | Deploy SevaPremi to preview |

## Internal Packages Pattern

All shared packages have **no build step**. They export TypeScript source directly. Each Next.js app transpiles them at build time via the `transpilePackages` array in `next.config.ts`:

```ts
// next.config.ts (in each app)
const nextConfig: NextConfig = {
  transpilePackages: [
    "@platform/db",
    "@platform/ui",
    "@platform/auth",
    "@platform/config",
    "@platform/community",
    "@platform/circles",
    "@platform/llm",
    "@platform/tailwind-config",
  ],
};
```

This means:

- Packages do not need `tsconfig` build outputs or a `dist/` folder.
- Changes to package source are picked up immediately in dev mode.
- The app's Next.js compiler handles all TypeScript and JSX transformation.

## Monorepo Structure

```
10xwebsite/
├── apps/
│   ├── 10xgrowth/          # 10xGrowth website (port 3000)
│   ├── sasarjan/            # SaSarjan website (port 3001)
│   └── sevapremi/           # SevaPremi website (port 3002)
├── packages/
│   ├── db/                  # @platform/db — Drizzle schema, db client, storage
│   ├── auth/                # @platform/auth — Supabase auth, hooks, views
│   ├── ui/                  # @platform/ui — shadcn/ui, Providers, dashboard layout
│   ├── config/              # @platform/config — AppConfig, AppConfigProvider
│   ├── community/           # @platform/community — Posts, comments, likes, shares
│   ├── circles/             # @platform/circles — Circles CRUD, memberships, milestones
│   ├── llm/                 # @platform/llm — ChatWidget, callLLM, route-handler factory
│   ├── api-contract/        # @platform/api-contract — Typed API route contract
│   ├── tailwind-config/     # @platform/tailwind-config — Shared Tailwind preset
│   └── stories/             # @platform/stories — Story components
├── scripts/                 # Deploy scripts
├── .github/workflows/       # CI/CD workflows
├── turbo.json
├── pnpm-workspace.yaml
├── drizzle.config.ts
└── package.json
```

### App Ports

| App | Port | Package Name |
|-----|------|--------------|
| 10xGrowth | 3000 | 10xgrowth-website |
| SaSarjan | 3001 | sasarjan-website |
| SevaPremi | 3002 | sevapremi-website |
