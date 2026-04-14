# Platform Resolution & Deployment Plan

This plan details the **Why**, **What**, and **How** for Resolving the critical issues currently affecting the production environment.

## 1. Authentication: Google OAuth Key Change
### **Why it happened**
Authentication via Google requires a Client ID and Secret that are authorized for specific domains. If the keys in Supabase represent a different project or don't have `https://sasarjan.com`, `https://10xgrowth.com`, etc., in their authorized redirect URIs, Google will reject the login attempt.

### **How to solve**
1. **Google Cloud Console**: Ensure your OAuth 2.0 Client IDs include the production domains in "Authorized redirect URIs" (e.g., `https://[PROJECT-ID].supabase.co/auth/v1/callback`).
2. **Supabase Dashboard**: Update the **Authentication > Providers > Google** settings with the correct Client ID and Secret.

---

## 2. Database URL: live Server Connectivity
### **Why it happened**
The `DATABASE_URL` environment variable is the "bridge" between the Next.js API routes and your PostgreSQL database. If this is missing or points to `localhost` in the Vercel settings, the live site will fail to fetch or save data.

### **How to solve**
1. **Vercel Dashboard**: Navigate to each project (10xGrowth, SaSarjan).
2. **Environment Variables**: Update `DATABASE_URL` to the production PostgreSQL connection string.
3. **Format**: Ensure it follows `postgresql://user:password@host:port/dbname`.

---

## 3. Redirect: Production vs. Localhost
### **Why it happened**
Supabase defaults to the site's base URL (usually `localhost:3000` in dev) for email verification links unless explicitly told otherwise. Additionally, the production domains were likely missing from the Supabase "Redirect URLs" allowlist.

### **How to solve**
1. **Code (Modified)**: Use the new `getAuthRedirectURL` utility.
    - **File**: `packages/auth/src/utils.ts`
    - **Logic**: Dynamically detects if the environment is production and uses the domain from `appConfig`.
2. **Supabase Dashboard**: Add these to **Authentication > URL Configuration > Redirect URLs**:
    - `https://10xgrowth.com/**`
    - `https://sasarjan.com/**`
    - `https://sevapremi.com/**`

---

## 4. SaSarjan Login Issue
### **Why it happened**
This was a two-fold failure:
1. **Type Error**: The `AppConfig` type was missing the `features` property, causing the production build to crash.
2. **SDK Property Mismatch**: In `Signup.tsx`, the code used `redirectTo` instead of `emailRedirectTo` for the `auth.signUp` method. Supabase ignores `redirectTo` for email signups, defaulting back to the base URL (localhost).

### **How to solve**
1. **File `packages/config/src/types.ts`**: Integrated `features?: AppFeaturesConfig` into the `AppConfig` interface.
2. **File `packages/auth/src/Signup.tsx`**: Changed the property to `emailRedirectTo`.
3. **File `apps/sasarjan/src/app/community/page.tsx`**: Added optional chaining to prevent "undefined" crashes.

---

## Deployment Checklist for the Team
- [ ] **Step 1**: Push the latest code changes (Utility, Types, and Auth fixes).
- [ ] **Step 2**: Update Vercel Environment Variables (`DATABASE_URL`).
- [ ] **Step 3**: Update Supabase Redirect URLs allowlist.
- [ ] **Step 4**: Update Supabase Google Auth Keys.
- [ ] **Step 5**: Trigger a clean "Redeploy" on Vercel for all apps.

## User Review Required

> [!IMPORTANT]
> The code is now ready and build-safe. The remaining success depends entirely on the **Vercel** and **Supabase** dashboard configurations listed above.
