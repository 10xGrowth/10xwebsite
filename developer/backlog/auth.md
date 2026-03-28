---
title: "Auth Backlog"
updated: "2026-03-28"
---

# Auth Backlog

## High Priority

### OAuth Providers
- **Priority:** high
- **Status:** not-started
- **Description:** Add Google and GitHub OAuth login via Supabase Auth. Currently only email/password is supported.
- **Scope:** `packages/auth/src/Login.tsx`, `packages/auth/src/Signup.tsx`, Supabase dashboard

### Email Verification Flow
- **Priority:** high
- **Status:** not-started
- **Description:** Implement email verification on signup. Supabase supports this natively but needs UI for the verification pending state.
- **Scope:** `packages/auth/src/Signup.tsx`, email templates in Supabase

## Medium Priority

### Session Refresh Handling
- **Priority:** medium
- **Status:** not-started
- **Description:** Handle expired sessions gracefully. Currently users may see errors when session expires mid-use.
- **Scope:** `packages/auth/src/use-auth.ts`, `packages/ui/src/lib/request.ts`

### Admin Role Management UI
- **Priority:** medium
- **Status:** not-started
- **Description:** Generalize SaSarjan's admin panel for use across all apps. Currently admin is sasarjan-specific.
- **Scope:** `packages/auth/`, `apps/sasarjan/src/app/admin/`

## Low Priority

### Password Strength Requirements
- **Priority:** low
- **Status:** not-started
- **Description:** Add client-side password strength indicator and enforce minimum requirements.
- **Scope:** `packages/auth/src/Signup.tsx`, `packages/auth/src/ResetPassword.tsx`
