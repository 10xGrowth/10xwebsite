Here's the current setup and the clean workflow to follow:

  Your Remotes

  ┌────────┬─────────────────────────┬──────────────────────────┐
  │ Remote │          Repo           │         Purpose          │
  ├────────┼─────────────────────────┼──────────────────────────┤
  │ origin │ 10xGrowth/10xwebsite    │ Team/org repo            │
  ├────────┼─────────────────────────┼──────────────────────────┤
  │ fork   │ ajaysanghani/10xwebsite │ Vercel deploys from this │
  └────────┴─────────────────────────┴──────────────────────────┘

  ---
  Daily Workflow

  1. Work on pre-main locally

  # Make your changes, then commit
  git add <files>
  git commit -m "your message"

  2. Push to origin (team repo)

  git push origin pre-main

  3. Push to fork's main (triggers Vercel deploy)

  git push fork pre-main:main

  ▎ This only works when pre-main is ahead of fork/main (fast-forward). If Vercel or someone else pushed directly to 
  fork/main, you'll get a rejected error.

  ---
  When Push is Rejected (fork/main has diverged)

  This happens when commits were made directly to fork/main (like the fix commits earlier). The safe fix:

  # Fetch latest fork state
  git fetch fork

  # Rebase pre-main on top of fork/main
  git rebase fork/main

  # Now push (fast-forward again)
  git push fork pre-main:main

  ---
  Recommended: Stop pushing directly to fork/main

  To avoid divergence permanently, always push via pre-main:main and never commit directly to fork/main. If you need 
  a hotfix for Vercel:

  # Make fix on pre-main
  git commit -m "hotfix"
  git push fork pre-main:main  # deploy
  git push origin pre-main     # sync team repo

  ---
  Summary of all 3 remotes in one push

  git push origin pre-main && git push fork pre-main:main
