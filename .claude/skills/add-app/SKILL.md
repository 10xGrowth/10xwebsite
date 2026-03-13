---
name: add-app
description: Scaffold a new app in the monorepo
user-invocable: true
---

# Add a New App to the Monorepo

Follow these steps exactly:

## 1. Scaffold the app
- Copy `apps/10xgrowth/` to `apps/<new-app-name>/`
- Update `apps/<new-app-name>/package.json`:
  - Change `name` to `<new-app-name>-website`
  - Change dev port (`--port <next-available-port>`)

## 2. Customize app identity
- Edit `src/config.ts`: set `slug`, `name`, `domain`, `logo`, `navLinks` to match the new brand
- Edit `src/app/globals.css`: update CSS variables for brand colors
- Edit `src/app/layout.tsx`: update Google Fonts, page metadata, and ensure `<AppConfigProvider config={appConfig}>` wraps children

## 3. Clean up app-specific content
- Replace views in `src/views/` with new app content
- Replace components in `src/components/` as needed
- Update `public/` assets (favicon, images, OG images)

## 4. Register the app in the database
- Add a row to the `apps` table with the new slug, name, and domain

## 5. Environment
- Create `apps/<new-app-name>/.env.local` with `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `DATABASE_URL`

## 6. Verify
- Run `pnpm turbo run build --filter=<new-app-name>-website` — must succeed
- Run `pnpm check` — no type errors
- Run `pnpm dev` and confirm the new app starts on its port

## Vercel deployment notes
- Root Directory: `apps/<new-app-name>`
- Framework Preset: Next.js
- Build/Output/Install: all defaults (no overrides)
- Ensure env vars in turbo.json include any new variables
