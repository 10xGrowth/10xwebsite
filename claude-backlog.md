# Claude Backlog

## Priority Tasks

### 1. Integrate Real Payments (Razorpay) for SaSarjan Book Sales
- **Status:** Not started
- **Impact:** High — blocks actual revenue from book sales
- **Description:** The "Collective Path of Humanity" checkout flow currently uses a simulated 2.5s delay instead of real payment processing. Razorpay is already in `package.json` but unused.
- **Scope:**
  - `apps/sasarjan/src/app/initiatives/collective-path-of-humanity/CheckoutFlow.tsx`
  - Razorpay integration, order creation in DB, payment verification

### 2. Build Out Remaining SaSarjan Initiative Pages
- **Status:** Not started
- **Impact:** High — 6 of 8 initiatives show only a "Coming Soon" button
- **Description:** Only 2 initiatives have dedicated pages (`collective-path-of-humanity` and `accident-free-auroville`). The other 6 fall through to the generic `[slug]` page. Content for NanhaSitara, TalentExcel, Incubator, etc. needs to be built out.
- **Scope:**
  - `apps/sasarjan/src/app/initiatives/` + new view components
  - Initiative definitions already exist in the data file

### 3. Add `book_interest` Table to Drizzle Schema
- **Status:** Not started
- **Impact:** Medium — ensures type safety and prevents schema drift
- **Description:** The SaSarjan `/api/book-interest` route writes to a `book_interest` table that exists only in Supabase — not tracked in the Drizzle schema (`packages/db/src/schema.ts`). This means `pnpm db:push` won't create it, and there's no type safety or Zod validation.
- **Scope:**
  - `packages/db/src/schema.ts` — add table definition
  - Update API route to use the typed Drizzle client
