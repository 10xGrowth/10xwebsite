# Google Authentication Implementation & Synchronization Guide

This document outlines the implementation of Google OAuth authentication, the process for synchronizing (transferring) credentials to the application database, and the testing procedures.

## Architecture Overview

The authentication system uses **Supabase Auth** as the identity provider. When a user signs in with Google:
1.  Supabase handles the OAuth handshake with Google.
2.  Supabase creates/updates a record in its internal `auth.users` table.
3.  The frontend captures this change via `onAuthStateChange`.
4.  The `AuthSyncProvider` mirrors essential user data (email, name, avatar) into the public `global_profiles` table.

---

## 1. External Setup (Google Cloud Console)

To enable Google Login, you must configure a project in the [Google Cloud Console](https://console.cloud.google.com/).

### Steps:
1.  **Create a Project**: Create a new project for your application.
2.  **Configure OAuth Consent Screen**:
    - Set User Type to "External".
    - Add required scopes: `.../auth/userinfo.email`, `.../auth/userinfo.profile`, `openid`.
3.  **Create Credentials**:
    - Type: **OAuth client ID**.
    - Application type: **Web application**.
    - **Authorized JavaScript origins**: `https://<your-project-id>.supabase.co`.
    - **Authorized redirect URIs**: `https://<your-project-id>.supabase.co/auth/v1/callback`.
4.  **Copy Credentials**: Note your **Client ID** and **Client Secret**.

---

## 2. Supabase Configuration

### Steps:
1.  Go to the **Authentication > Providers** section in your Supabase Dashboard.
2.  Locate **Google** and toggle it to **Enabled**.
3.  Enter the **Client ID** and **Client Secret** obtained from Google.
4.  Save changes.

---

## 3. Frontend Implementation

### SocialAuth Component
The `SocialAuth` component triggers the sign-in flow.

```tsx
// Location: packages/auth/src/SocialAuth.tsx
const handleGoogleLogin = async () => {
  const { error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: `${window.location.origin}/dashboard`,
      queryParams: {
        access_type: 'offline',
        prompt: 'consent',
      },
    },
  });
};
```

### AuthSyncProvider (Transferring Credentials)
The "Transfer" occurs here. We detect a session and upsert data into the `global_profiles` table.

```tsx
// Location: packages/auth/src/AuthSyncProvider.tsx
supabase.auth.onAuthStateChange(async (event, session) => {
  if (session?.user && (event === 'SIGNED_IN' || event === 'INITIAL_SESSION')) {
    const user = session.user;
    
    // Sync to global_profiles
    const { error } = await supabase.from("global_profiles").upsert({
      id: user.id,
      full_name: user.user_metadata?.full_name || "User",
      email: user.email!,
      avatar_url: user.user_metadata?.avatar_url || null,
    });
  }
});
```

---

## 4. Testing Procedure

### Local Testing
1.  **Environment Variables**: Ensure `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are correct in `.env.local`.
2.  **Run the App**: `pnpm dev`.
3.  **Navigate to Login**: Go to `/login`.
4.  **Click "Continue with Google"**:
    - You should be redirected to Google's account selection page.
    - After selection, you should be redirected back to `http://localhost:3000/dashboard` (or your local port).
5.  **Verify Synchronization**:
    - Check your Supabase Dashboard **Authentication** tab for the new user.
    - Check the **Table Editor > global_profiles** table to ensure the user's name and email were correctly synced.

### Common Issues & Troubleshooting
- **Redirect URI Mismatch**: Ensure the redirect URI in Google Console exactly matches the one displayed in Supabase.
- **Missing Scopes**: If avatar or name is missing, ensure the OAuth consent screen has the `profile` scope enabled.
- **Cross-Domain Issues**: In this monorepo, ensure each app's `window.location.origin` is added to the "Additional Redirect URLs" in Supabase Auth settings.
