# Gemini Backlog

This file tracks high-priority tasks for the codebase as identified by Gemini CLI.

## 1. Initialize a Foundational Test Suite (Vitest)
- **Goal**: Set up Vitest to test the shared logic in `packages/auth` and `packages/db`.
- **Why**: Ensures that changes to the core identity and database schema don't silently break the multi-app "joining" logic.

## 2. Implement CI/CD (GitHub Actions)
- **Goal**: Create a `.github/workflows/ci.yml` that runs `pnpm check` (Type-checking) and `pnpm build` on every Pull Request.
- **Why**: Catches "it works on my machine" errors and ensures that changes in one package don't break downstream apps before they are merged.

## 3. Consolidate UI Infrastructure
- **Goal**: Move all shared UI primitives and Radix dependencies entirely into `@platform/ui`.
- **Why**: This enforces a "Single Source of Truth" for your design system, reduces bundle size by avoiding version mismatches, and makes it much faster to spin up a third or fourth app.

---
*Generated on 12 March 2026*
