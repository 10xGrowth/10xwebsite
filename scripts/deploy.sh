#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────────────────────
# deploy.sh  — local Vercel deployment helper
#
# Usage:
#   ./scripts/deploy.sh 10xgrowth           # deploy 10xGrowth to production
#   ./scripts/deploy.sh sasarjan            # deploy SaSarjan to production
#   ./scripts/deploy.sh all                 # deploy both in parallel
#   ./scripts/deploy.sh 10xgrowth preview   # deploy 10xGrowth as preview
#   ./scripts/deploy.sh sasarjan  preview   # deploy SaSarjan as preview
#
# Prerequisites:
#   - Vercel CLI installed: pnpm add -g vercel
#   - Logged in: vercel login
#   - Projects linked (first-time only, see README below)
# ─────────────────────────────────────────────────────────────────────────────

set -e

APP="${1:-all}"
ENV="${2:-production}"
PROD_FLAG=""
[ "$ENV" = "production" ] && PROD_FLAG="--prod"

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

deploy_app() {
  local app="$1"
  local dir="$ROOT_DIR/apps/$app"

  echo ""
  echo "▶  Deploying $app ($ENV) ..."
  echo "   Directory: $dir"
  echo ""

  (
    cd "$dir"
    vercel pull --yes --environment="$ENV"
    vercel build $PROD_FLAG
    vercel deploy --prebuilt $PROD_FLAG
  )

  echo ""
  echo "✓  $app deployed successfully"
}

case "$APP" in
  10xgrowth)
    deploy_app "10xgrowth"
    ;;
  sasarjan)
    deploy_app "sasarjan"
    ;;
  all)
    echo "▶  Deploying all apps in parallel ..."
    deploy_app "10xgrowth" &
    PID1=$!
    deploy_app "sasarjan" &
    PID2=$!

    wait $PID1 && echo "✓  10xgrowth done" || echo "✗  10xgrowth failed"
    wait $PID2 && echo "✓  sasarjan done"  || echo "✗  sasarjan failed"
    ;;
  *)
    echo "Usage: $0 [10xgrowth|sasarjan|all] [production|preview]"
    exit 1
    ;;
esac
