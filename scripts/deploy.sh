#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────────────────────
# deploy.sh  — local Vercel deployment helper
#
# Usage:
#   ./scripts/deploy.sh                       # deploy 10xGrowth to production
#   ./scripts/deploy.sh 10xgrowth preview     # deploy 10xGrowth as preview
#
# Prerequisites:
#   - Vercel CLI installed: pnpm add -g vercel
#   - Logged in: vercel login
#   - Project linked (first-time only)
# ─────────────────────────────────────────────────────────────────────────────

set -e

APP="${1:-10xgrowth}"
ENV="${2:-production}"
PROD_FLAG=""
[ "$ENV" = "production" ] && PROD_FLAG="--prod"

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

if [ "$APP" != "10xgrowth" ]; then
  echo "Usage: $0 [10xgrowth] [production|preview]"
  exit 1
fi

echo ""
echo "▶  Deploying $APP ($ENV) ..."
echo ""

(
  cd "$ROOT_DIR/apps/$APP"
  vercel pull --yes --environment="$ENV"
  vercel build $PROD_FLAG
  vercel deploy --prebuilt $PROD_FLAG
)

echo ""
echo "✓  $APP deployed successfully"
