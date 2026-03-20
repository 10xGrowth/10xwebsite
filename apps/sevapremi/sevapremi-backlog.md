
  SevaPremi — Pending Work

  Phase 1 Remaining (Immediate)

  - pnpm db:push — create new tables in test database
  - pnpm db:seed — populate sevapremi demo data
  - Copy .env.local vars to .env.production for sevapremi
  - Manual testing: browse circles, view detail, join, create with AI
  - Extend usePosts in @platform/community to accept optional circleId filter

  Phase 2 (Next)

  - 2A: Razorpay payments — create-order, verify, webhook API routes
  - 2B: Simple points — award on circle_created, joined, update_posted, milestone_completed, donation_made
  - 2C: Location filtering — state/city dropdowns on browse page

  Phase 3+ (Future)

  - Translation (next-intl + LLM translate button)
  - Voice input (Web Speech API → AI draft)
  - Photo proof (Supabase storage uploads in circle updates)
  - AI execution coach (cron-triggered LLM analysis)
  - Advanced gamification (levels, badges, leaderboard)

  The build was passing for sevapremi-website + 10xgrowth-website when you left off. The most immediate next step is running pnpm db:push + pnpm db:seed to
  get the database tables created.
