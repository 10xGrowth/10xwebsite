# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm dev                    # Start the site in dev mode (port 3000)
pnpm build                  # Production build
pnpm check                  # TypeScript type checking

# Equivalent filtered forms (used by Vercel):
pnpm turbo run dev --filter=10xgrowth-website
pnpm turbo run build --filter=10xgrowth-website
```

There is no test suite configured.

## Architecture

The **10xGrowth marketing website** — a Next.js 15 App Router site in a small Turborepo. There is no login, no database and no Supabase. Form submissions are saved to a **Notion database**.

### Repo structure

```
├── apps/
│   └── 10xgrowth/          # 10xGrowth website (Next.js 15, port 3000)
├── packages/
│   ├── ui/                 # @platform/ui — shadcn/ui components, Providers, Footer, LegalArticle, utils
│   ├── config/             # @platform/config — AppConfig interface, AppConfigProvider context
│   └── tailwind-config/    # @platform/tailwind-config — Shared Tailwind preset
├── turbo.json
└── pnpm-workspace.yaml
```

### Internal packages (no build step)

Packages use TypeScript source directly — no bundler. Next.js transpiles them via `transpilePackages` in `next.config.ts`.

### Site identity via React Context

`apps/10xgrowth/src/config.ts` satisfies the `AppConfig` interface (name, domain, logo, email, navLinks). `layout.tsx` wraps children in `<AppProviders>` (AppConfigProvider + Providers). Shared components like `Footer` and `LegalArticle` read it via `useAppConfig()`.

### Page structure pattern

Pages in `apps/10xgrowth/src/app/` are thin wrappers that export metadata and render a view component from `src/views/`. Add new public pages to `src/app/sitemap.ts`.

### Forms → Notion

- **Schemas** (`src/lib/forms.ts`): `contactSchema`, `newsletterSchema` — shared by client forms and API routes.
- **Client hooks** (`src/hooks/use-contact.ts`, `use-newsletter.ts`): POST to the API routes and show toasts.
- **API routes** (`src/app/api/contact`, `src/app/api/newsletter`): validate, then call `createNotionSubmission()`.
- **Notion client** (`src/lib/notion.ts`, server-only): creates a page in the Notion database via the REST API.

Forms using it: homepage `ContactSection` (contact + newsletter) and the E31 Czar enquiry form (`views/E31Czar.tsx`, sent as `subject: "E31 Czar Secure AI Appliance Enquiry"`).

The Notion database must have these properties (case-sensitive): **Name** (Title), **Email** (Email), **Phone** (Phone), **Type** (Select), **Message** (Text). `Type` is `Contact`, `Newsletter`, or the form's `subject`; Notion creates new select options automatically.

### Environment variables

| Variable | Required | Purpose |
|---|---|---|
| `NOTION_API_KEY` | Yes | Secret of the Notion internal integration |
| `NOTION_DATABASE_ID` | Yes | Database the integration has been connected to |

Local values go in `apps/10xgrowth/.env.local` (see `.env.example`). Any new env var must also be added to the `env` array in `turbo.json`, or Vercel won't pass it to the build.

### UI components

`packages/ui/src/components/` contains shadcn/ui components — do not manually edit these; regenerate via the shadcn CLI if updates are needed.

Site-specific components (Navigation, sections/, e31/) live in `apps/10xgrowth/src/components/`.

### Styling

Tailwind CSS v3 with shared preset from `@platform/tailwind-config`. The app owns its `globals.css` with brand CSS variables. Fonts are loaded from Google Fonts in `layout.tsx`.

### Vercel Deployment

Deploys from the fork (`ajaysanghani/10xwebsite` via SSH).

- Root Directory: **empty (repo root)**
- Framework Preset: Next.js
- Build Command: `pnpm turbo run build --filter=10xgrowth-website`
- Install Command: `pnpm install`
- Output Directory: default (do not override)
