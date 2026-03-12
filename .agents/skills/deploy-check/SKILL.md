---
name: deploy-check
description: Pre-deployment verification checklist
user-invocable: true
---

# Pre-Deployment Check

Run these checks before pushing to deploy:

## 1. Build all apps
```bash
pnpm build
```
All apps must build successfully with no errors.

## 2. Type check
```bash
pnpm check
```
No TypeScript errors allowed.

## 3. Verify environment variables
- Check `turbo.json` — the `env` array must include all env vars used by apps:
  - `NEXT_PUBLIC_SUPABASE_URL`
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
  - `DATABASE_URL`
  - `RESEND_API_KEY`
- If any new env vars were added, they MUST be in turbo.json or Vercel won't pass them to the build.

## 4. Vercel config traps to avoid
- **10xgrowth**: Root Directory must be EMPTY (repo root), Build Command override: `pnpm turbo run build --filter=10xgrowth-website`, Install Command override: `pnpm install`
- **sasarjan**: Root Directory: `apps/sasarjan`, all other settings: defaults
- NEVER set Output Directory manually — only the default works
- NEVER set Root Directory to `apps/<name>` for 10xgrowth — Turbo detection produces empty output

## 5. Git remotes
- `origin` = org repo (`10xGrowth/10xwebsite`)
- `fork` = personal repo (`ajaysanghani/10xwebsite`) — Vercel deploys from fork
- Both use SSH. Push to `fork` for deployment.
