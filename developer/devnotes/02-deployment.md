---
title: "Deployment"
section: "Global Configuration"
order: 2
---

# Deployment

## Git Remotes

| Remote | Repository | Purpose |
|--------|-----------|---------|
| `origin` | `git@github.com:10xGrowth/10xwebsite` | Organization repo (main development) |
| `fork` | `git@github.com:ajaysanghani/10xwebsite` | Personal fork (Vercel deploys from here) |

Both remotes use **SSH** URLs. HTTPS times out on large pushes.

Vercel deploys from the **fork** (free tier). After merging to main on `origin`, push to `fork` to trigger deployments.

## Vercel Project Configurations

### 10xGrowth

| Setting | Value |
|---------|-------|
| Root Directory | **Empty (repo root)** |
| Framework Preset | Next.js |
| Build Command (override) | `pnpm turbo run build --filter=10xgrowth-website` |
| Install Command (override) | `pnpm install` |
| Output Directory | Default (no override) |

### SaSarjan

| Setting | Value |
|---------|-------|
| Root Directory | `apps/sasarjan` |
| Framework Preset | Next.js |
| Build Command | Default |
| Install Command | Default |
| Output Directory | Default |

### SevaPremi

| Setting | Value |
|---------|-------|
| Root Directory | `apps/sevapremi` |
| Framework Preset | Next.js |
| Build Command | Default |
| Install Command | Default |
| Output Directory | Default |

> **Note**: SevaPremi is not yet deployed to Vercel.

## Known Gotchas

- **Do NOT set Root Directory to `apps/<name>` for 10xgrowth.** Vercel's Turbo detection hijacks the build, producing empty output (356ms build, 404 errors). Keep the Root Directory empty and use a custom Build Command with `--filter` instead.
- **Do NOT override Output Directory.** Setting it to `apps/<name>/.next` or `.next` both fail. Only the default works.
- **HTTPS push timeouts.** Always use SSH remotes for pushing. HTTPS connections time out on large pushes to this repo.

## Deploy Scripts

The `scripts/deploy.sh` script uses the Vercel CLI to build and deploy:

```bash
# Build and deploy a single app
vercel build
vercel deploy --prebuilt

# Or deploy to production
vercel deploy --prebuilt --prod
```

Supports deploying a single app or all apps in parallel.

## Local Deploy Workflow

| Command | Description |
|---------|-------------|
| `pnpm deploy` | Deploy all apps to production |
| `pnpm deploy:10x` | Deploy 10xGrowth to production |
| `pnpm deploy:sasarjan` | Deploy SaSarjan to production |
| `pnpm deploy:sevapremi` | Deploy SevaPremi to production |
| `pnpm deploy:preview` | Deploy all apps to preview |
| `pnpm deploy:10x:preview` | Deploy 10xGrowth to preview |
| `pnpm deploy:sasarjan:preview` | Deploy SaSarjan to preview |
| `pnpm deploy:sevapremi:preview` | Deploy SevaPremi to preview |

## GitHub Actions

Three workflows in `.github/workflows/`:

### `deploy-10xgrowth.yml`

- **Trigger**: Auto on push to `main` when paths match `apps/10xgrowth/**` or `packages/**`
- **Action**: Builds and deploys 10xGrowth to production

### `deploy-sasarjan.yml`

- **Trigger**: Auto on push to `main` when paths match `apps/sasarjan/**` or `packages/**`
- **Action**: Builds and deploys SaSarjan to production

### `deploy-all.yml`

- **Trigger**: Manual (`workflow_dispatch`)
- **Input**: Choose `production` or `preview`
- **Action**: Deploys all apps to the selected environment

## Required GitHub Secrets

These secrets must be configured on the **fork** repository (`ajaysanghani/10xwebsite`):

| Secret | Purpose |
|--------|---------|
| `VERCEL_TOKEN` | Vercel API token for CLI authentication |
| `VERCEL_ORG_ID` | Vercel organization/team ID |
| `VERCEL_PROJECT_ID_10XGROWTH` | Vercel project ID for 10xGrowth |
| `VERCEL_PROJECT_ID_SASARJAN` | Vercel project ID for SaSarjan |

## Typical Deploy Flow

1. Develop on a feature branch.
2. Merge to `main` on `origin`.
3. Push `main` to `fork`: `git push fork main`
4. GitHub Actions on `fork` auto-deploy affected apps.
5. Alternatively, run `pnpm deploy` locally for immediate deployment.
