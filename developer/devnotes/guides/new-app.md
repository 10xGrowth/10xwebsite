---
title: "Adding a New App"
section: "Guides"
order: 0
---

# Adding a New App to the Monorepo

Step-by-step guide to scaffold a new Next.js 15 app that shares the platform's auth, database, UI, and community features.

## Prerequisites

- Node.js 18+, pnpm 9+
- Access to Supabase project
- Familiarity with the monorepo structure

## Steps

### 1. Copy Template

```bash
cp -r apps/sasarjan apps/<new-app>
```

SaSarjan is the recommended template (simpler than 10xgrowth, more complete than sevapremi).

### 2. Update package.json

```json
{
  "name": "<new-app>-website",
  "scripts": {
    "dev": "next dev -p <port>",
    "build": "next build",
    "check": "tsc --noEmit"
  }
}
```

Choose an unused port (3000=10xgrowth, 3001=sasarjan, 3002=sevapremi).

### 3. Customize src/config.ts

```typescript
import { AppConfig } from "@platform/config";

export const appConfig: AppConfig = {
  slug: "<new-app>",
  name: "Your App Name",
  domain: "<new-app>.com",
  logo: "/logo.svg",
  email: "info@<new-app>.com",
  features: {
    stories: { enabled: false, route: "/stories" },
    community: {
      enabled: true,
      route: "/community",
      allowedPostTypes: ["story", "idea", "knowledge"],
      // ...
    },
    circles: { enabled: false, route: "/circles" },
    chat: { enabled: false, route: "/chat" },
  },
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Community", href: "/community", feature: "community" },
  ],
};
```

### 4. Customize globals.css

Override CSS variables for your brand:

```css
:root {
  --primary: 220 70% 50%;        /* Your brand color in HSL */
  --primary-foreground: 0 0% 100%;
  --secondary: 180 60% 40%;
  /* ... other overrides */
}
```

Load your fonts in `layout.tsx` via Google Fonts.

### 5. Add to Seed Data

In `packages/db/src/seed.ts`, add your app to the apps array:

```typescript
{ slug: "<new-app>", name: "Your App Name", domain: "<new-app>.com" }
```

### 6. Update next.config.ts

Ensure all 8 transpilePackages are listed:

```typescript
transpilePackages: [
  "@platform/db", "@platform/ui", "@platform/auth", "@platform/config",
  "@platform/community", "@platform/circles", "@platform/llm", "@platform/tailwind-config",
],
```

Update `images.remotePatterns` for your domain.

### 7. Create Navigation & Footer

Customize `src/components/Navigation.tsx` and `src/components/Footer.tsx` for your brand.

### 8. Create Landing Page

Build `src/views/Home.tsx` and section components in `src/components/sections/`.

### 9. Remove Template-Specific Code

Delete any sasarjan-specific views, components, admin pages, initiative pages, etc.

### 10. Add Root Scripts

In root `package.json`:

```json
{
  "dev:<app>": "turbo run dev --filter=<new-app>-website",
  "build:<app>": "turbo run build --filter=<new-app>-website",
  "deploy:<app>": "bash scripts/deploy.sh <new-app>"
}
```

### 11. Install & Test

```bash
pnpm install
pnpm dev:<app>
```

### 12. Seed Databases

```bash
pnpm db:seed        # test database
pnpm db:seed:prod   # production database
```

### 13. Deploy to Vercel

1. Create new Vercel project from the fork repo
2. Root Directory: `apps/<new-app>`
3. Framework: Next.js
4. All other settings: defaults
5. Add environment variables: NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, DATABASE_URL

### 14. Add GitHub Actions (Optional)

Copy `.github/workflows/deploy-sasarjan.yml`, update:
- Workflow name
- Path filters to `apps/<new-app>/**`
- Vercel project ID secret name

## Checklist

- [ ] Copied template app
- [ ] Updated package.json (name, port)
- [ ] Customized config.ts (slug, name, domain, features, navLinks)
- [ ] Customized globals.css (brand colors)
- [ ] Added to seed data
- [ ] Updated next.config.ts (transpilePackages, images)
- [ ] Created Navigation.tsx and Footer.tsx
- [ ] Created landing page
- [ ] Removed template-specific code
- [ ] Added root scripts
- [ ] Ran pnpm install, tested with dev
- [ ] Seeded both databases
- [ ] Created Vercel project with env vars
- [ ] (Optional) Added GitHub Actions workflow
