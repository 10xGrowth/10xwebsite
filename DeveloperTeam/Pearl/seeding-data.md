# Database Seeding Documentation

This guide explains how to populate the 10xGrowth platform with realistic, high-quality sample data using the provided seed script.

## Purpose of Seeding

The seed script (`packages/db/src/seed.ts`) is designed to:
- Reset the database to a clean, known state for development and testing.
- Populate the system with 20 realistic user personas across all apps.
- Generate 150+ diverse community posts with cross-app visibility.
- Simulate social interactions (likes, comments, application responses) to ensure UI/UX stability.

---

## Running the Seed Script

> [!WARNING]
> Running the seed script will **TRUNCATE** (completely delete) all data in the target database before repopulating it. Use with caution on production environments.

### 1. Seed Test Database
This uses the `.env.local` configuration.
```bash
pnpm db:seed
```

### 2. Seed Production Database
This uses the `.env.production` configuration.
```bash
pnpm db:seed:prod
```

---

## Seeding Strategy (The "Clean Slate")

The script follows a cascading truncation process to ensure a clean slate:
1. **Truncation**: Temporarily disables foreign key constraints and clears all relevant tables (Comments, Likes, Posts, Profiles, Wallets, etc.).
2. **App Registry**: Ensures foundational app records (10xGrowth, SaSarjan, TalentExcel, SevaPremi) exist.
3. **Profile Types**: Ensures role-based profile types (Entrepreneur, Investor, Student, NGO, etc.) are available.

---

## Sample Data Overview

### 1. User Personas (20 total)
The script creates 20 unique "User Personas" with consistent IDs (`00000000-0000-0000-0000-0000000000XX`).
- **Diverse Roles**: Each user is assigned roles like "Entrepreneur", "NGO Organizer", or "Investor".
- **Cross-App Memberships**: Users automatically join multiple applications within the monorepo based on their persona profile.
- **Initial Wallets**: 10xGrowth users get pre-loaded wallets with 10 credits and plan assignments.

### 2. Community Content (150+ posts)
Realistic posts are generated using templates tailored to each application's focus:
- **10xGrowth**: Business stories, scaling playbooks, angel investment rounds.
- **SaSarjan**: Solutions for social impact, environmental problems, and circular economy learning.
- **TalentExcel**: Job postings, remote internship opportunities, and career fair events.
- **SevaPremi**: Circle milestone updates and literacy workshop announcements.

### 3. Interactions & Engagement
- **Social Proof**: ~200 likes and 80 comments are distributed across the generated posts.
- **Post Responses**: Applications/registrations for jobs and events are seeded to test the "Manage Responses" features in the dashboard.

---

## Developer Customization

### Adding New Personas
To add a new sample user, update the `personas` array in `packages/db/src/seed.ts`. Each persona needs:
- A unique `id` (use a version 4 UUID).
- A `name`, `email`, and `city`.
- A list of `types` (profile type slugs) and `apps` (application slugs) they belong to.

### Modifying Post Templates
Update `growthPosts`, `innovationPosts`, etc., inside the `seed()` function to change the content that gets generated during the seed process.

> [!TIP]
> Use the Seed Script to test new database columns or RLS policies as it provides a reproducible dataset for stress testing the UI components.
