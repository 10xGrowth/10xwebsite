# Configuration & Migration Guide

This guide provides steps for the manual configuration changes requested.

## 1. Google Cloud Console: Changing Project Owner

To change the email associated with the Google Cloud project to the website owner:

### Add the New Owner
1.  Go to the [Google Cloud Console](https://console.cloud.google.com/).
2.  Select your project from the top dropdown.
3.  In the left sidebar, navigate to **IAM & Admin** > **IAM**.
4.  Click **+ GRANT ACCESS** at the top.
5.  In the **New principals** field, enter the website owner's email address.
6.  In the **Select a role** dropdown, choose **Project** > **Owner**.
7.  Click **SAVE**.

### Update OAuth Consent Screen
1.  Navigate to **APIs & Services** > **OAuth consent screen**.
2.  Click **EDIT APP**.
3.  Under **App information**, update the **User support email** to the owner's email.
4.  Under **Developer contact information**, update the email address.
5.  Click **SAVE AND CONTINUE** through the remaining steps.

---

## 2. Database Migration: Switching from Test to Live

To move from a test database to a live database, you need to update the environment variables in your deployment platform (e.g., Vercel) and locally.

### Step A: Get Live Supabase Credentials
1.  Log in to your [Supabase Dashboard](https://app.supabase.com/).
2.  Select your **Live** project.
3.  Go to **Project Settings** > **API**.
4.  Copy the `Project URL` and `anon public` key.
5.  Go to **Project Settings** > **Database**.
6.  Copy the `Transaction mode` connection string (usually starts with `postgres://...`). **Note:** You will need the database password you set during project creation.

### Step B: Update Environment Variables
Update the following variables in your `.env.local` (for development) and in your **Vercel Project Settings** > **Environment Variables** (for production):

| Variable | Value |
| :--- | :--- |
| `NEXT_PUBLIC_SUPABASE_URL` | Your Live Project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Live `anon` API Key |
| `DATABASE_URL` | Your Live PostgreSQL Connection String |

> [!TIP]
> After updating variables in Vercel, you must trigger a **New Deployment** for the changes to take effect.

### Step C: Push Schema to Live DB
Once the `DATABASE_URL` is updated in your local `.env.local`, run the following command to sync your Drizzle schema to the live database:
```bash
pnpm db:push
```
