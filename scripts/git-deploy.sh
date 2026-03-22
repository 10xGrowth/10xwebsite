#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────────────────────
# git-deploy.sh  — promote pre-main → main → push to org + fork (triggers Vercel)
#
# Usage:
#   ./scripts/git-deploy.sh
#
# Flow:
#   1. Ensures you are on pre-main with a clean working tree
#   2. Merges pre-main into main (fast-forward only)
#   3. Pushes main to origin  (10xGrowth/10xwebsite)
#   4. Pushes main to fork    (ajaysanghani/10xwebsite  → triggers Vercel)
#   5. Switches back to pre-main
# ─────────────────────────────────────────────────────────────────────────────

set -e

# ── Guards ───────────────────────────────────────────────────────────────────

CURRENT=$(git branch --show-current)
if [ "$CURRENT" != "pre-main" ]; then
  echo "❌  Must be on pre-main. Currently on: $CURRENT"
  exit 1
fi

if ! git diff --quiet || ! git diff --staged --quiet; then
  echo "❌  Working tree is not clean. Commit or stash changes first."
  exit 1
fi

# ── Sync local pre-main with origin before promoting ─────────────────────────

echo "▶  Fetching latest from origin..."
git fetch origin

BEHIND=$(git rev-list --count pre-main..origin/pre-main 2>/dev/null || echo 0)
if [ "$BEHIND" -gt 0 ]; then
  echo "⚠  origin/pre-main has $BEHIND commit(s) your local doesn't. Pull first:"
  echo "   git pull origin pre-main"
  exit 1
fi

# ── Promote to main ───────────────────────────────────────────────────────────

echo "▶  Merging pre-main into main (fast-forward)..."
git checkout main
git merge pre-main --ff-only

# ── Push ─────────────────────────────────────────────────────────────────────

echo "▶  Pushing to origin/main (10xGrowth/10xwebsite)..."
git push origin main

echo "▶  Pushing to fork/main (ajaysanghani/10xwebsite → Vercel)..."
git push fork main

# ── Return ───────────────────────────────────────────────────────────────────

git checkout pre-main

echo ""
echo "✅  Done! Vercel deployment triggered from fork/main."
echo "    Track it at: https://vercel.com/dashboard"
