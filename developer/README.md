# Developer Documentation

Welcome to the 10xwebsite monorepo developer docs. Browse these pages in the DevTools viewer app (`pnpm dev:devtools` → http://localhost:3003) or read them directly in your editor.

## Global Configuration

- [Monorepo Setup](devnotes/00-monorepo-setup.md) — Turborepo, pnpm, root scripts, internal packages
- [Environment Variables](devnotes/01-environment-variables.md) — .env strategy, required vars, Vercel passthrough
- [Deployment](devnotes/02-deployment.md) — Vercel, dual-remote git, deploy scripts, GitHub Actions
- [Database](devnotes/03-database.md) — Drizzle ORM, push/seed workflow, RLS, schema overview
- [Tailwind Config](devnotes/04-tailwind-config.md) — Shared preset, CSS variables, per-app branding

## Package Modules

- [@platform/db](devnotes/packages/db.md) — 24 tables, client vs server exports, Zod schemas
- [@platform/auth](devnotes/packages/auth.md) — Auth flow, components, hooks, Supabase
- [@platform/ui](devnotes/packages/ui.md) — shadcn components, dashboard layout, Providers
- [@platform/config](devnotes/packages/config.md) — AppConfig, feature flags, useAppConfig
- [@platform/community](devnotes/packages/community.md) — 12 post types, components, hooks, actions
- [@platform/circles](devnotes/packages/circles.md) — 6 categories, components, hooks, milestones
- [@platform/llm](devnotes/packages/llm.md) — ChatWidget, callLLM, 4 AI providers
- [@platform/api-contract](devnotes/packages/api-contract.md) — Route definitions
- [@platform/tailwind-config](devnotes/packages/tailwind-config.md) — Preset detail, plugins
- [@platform/stories](devnotes/packages/stories.md) — Stub status

## App Documentation

- [10xGrowth](devnotes/apps/10xgrowth.md) — B2B growth consulting, 7 services, AI Advisor
- [SaSarjan](devnotes/apps/sasarjan.md) — Collective prosperity, admin panel, initiatives
- [SevaPremi](devnotes/apps/sevapremi.md) — Collective action, Circles, impact platform
- [DevTools](devnotes/apps/devtools.md) — Internal dev portal, docs, bugs, schema browser, freshness audit

## Guides

- [Adding a New App](devnotes/guides/new-app.md) — Step-by-step scaffold → config → seed → deploy
- [Keeping Docs Fresh](devnotes/guides/doc-freshness.md) — Three-layer freshness system: Claude hook, git hook, devtools audit
- [Release Workflow](devnotes/guides/release-workflow.md) — Semi-automated release notes: generate from git, review, deploy

## Backlog

- [DevTools](backlog/devtools.md) — DevTools improvements & future features
- [Auth](backlog/auth.md) — Authentication & profile tasks
- [Community](backlog/community.md) — Community feature tasks
- [Circles](backlog/circles.md) — Circles feature tasks
- [Deployment](backlog/deployment.md) — Infrastructure & deployment tasks
- [UI](backlog/ui.md) — UI/design tasks
- [Database](backlog/database.md) — Schema & migration tasks
- [LLM](backlog/llm.md) — AI/LLM tasks
- [SevaPremi](backlog/sevapremi.md) — SevaPremi Phase 2+ tasks
- [SaSarjan](backlog/sasarjan.md) — SaSarjan-specific tasks
- [10xGrowth](backlog/10xgrowth.md) — 10xGrowth-specific tasks
