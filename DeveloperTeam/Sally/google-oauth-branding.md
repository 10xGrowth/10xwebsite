# Google OAuth Branding Guide — Sasarjan

> Replace the Supabase URL with your app name and logo in the Google sign-in popup.  


---

## The Problem

When users click "Sign in with Google", they currently see:

```
You're signing back in to lxoipgtqqsjvqqaqeohu.supabase.co
```

**After this guide, they will see:**

```
Sign in to Sasarjan
[Your Logo] sasarjan.com
```

---

## What You Need Before Starting

- [ ] Logo PNG — 120×120px, square, transparent or white background
- [ ] Privacy Policy page at `sasarjan.com/privacy`
- [ ] Terms of Service page at `sasarjan.com/terms`
- [ ] Access to your domain DNS settings (GoDaddy / Cloudflare / Namecheap)
- [ ] Access to Google Cloud Console with the correct project selected

---

## Phase 1 — Google Cloud OAuth Consent Screen

**This is the main fix. Do this first. Takes ~5 minutes.**

The OAuth Consent Screen controls the app name, logo, and support email shown in the Google sign-in popup. Your current popup shows the Supabase URL because this was never filled in.

### Step 1.1 — Open Google Cloud Console

Navigate to: **https://console.cloud.google.com/apis/credentials/consent**

> ⚠️ Make sure you select the **correct Google Cloud project** — the one that has your Supabase OAuth credentials.

### Step 1.2 — Fill in App Information

Go to **Edit App** and fill in these fields:

| Field | Value |
|---|---|
| App name | `Sasarjan` |
| User support email | `your@email.com` |
| App logo | Upload 120×120px PNG |
| Homepage URL | `https://sasarjan.com` |
| Privacy policy URL | `https://sasarjan.com/privacy` |
| Terms of service URL | `https://sasarjan.com/terms` |
| Developer contact email | `your@email.com` |

> ℹ️ The **App name "Sasarjan"** is exactly what replaces the Supabase URL in the popup title. This is the most important field.

### Step 1.3 — Save and Confirm

Click **Save and Continue** through all the screens. You don't need to publish to production yet — even in "Testing" mode, the branding shows for your test users.

**Result:** The next sign-in attempt will show "Sign in to Sasarjan" with your logo.

---

## Phase 2 — Domain Verification via Google Search Console

**Required to remove the "Google hasn't verified this app" warning.**

Google requires you to prove you own `sasarjan.com` before approving your OAuth app. You do this by adding a DNS TXT record.

### Step 2.1 — Open Google Search Console

Navigate to: **https://search.google.com/search-console**

Click **Add property** → choose **Domain** type → enter `sasarjan.com`

### Step 2.2 — Add DNS TXT Record

Google will give you a TXT record. Go to your domain registrar and add it:

```
Type:  TXT
Name:  @   (or leave blank — means root domain)
Value: google-site-verification=xxxxxxxxxxxxxxxxxxxxxxxx
TTL:   3600 (or default)
```

> ⚠️ DNS changes can take 5–60 minutes to propagate. Wait ~15 minutes, then click **Verify** in Search Console.

### Step 2.3 — Link Verified Domain to OAuth App

Go back to **Google Cloud → OAuth Consent Screen → Authorized domains**.

Add `sasarjan.com` — it will now appear with a green verified checkmark.

**Result:** You can now submit for Google's full app verification and permanently remove the warning.

---

## Phase 3 — Supabase Custom Auth Domain (Optional)

**For a fully branded experience. Requires Supabase Pro ($25/month).**

Even after Phases 1 & 2, the post-login redirect still passes through `supabase.co`. This phase replaces it with `auth.sasarjan.com`.

### Step 3.1 — Enable Custom Domain in Supabase

Navigate to: **Supabase Dashboard → Settings → Custom Domains**

Enter your desired subdomain: `auth.sasarjan.com`

### Step 3.2 — Add CNAME Record to DNS

Supabase will give you a CNAME value. Add it to your DNS:

```
Type:  CNAME
Name:  auth
Value: [your-project-ref].supabase.co
TTL:   3600
```

### Step 3.3 — Update Google OAuth Redirect URIs

After the custom domain is live, add the new redirect URI in Google Cloud:

Navigate to: **Google Cloud → APIs → Credentials → Edit your OAuth 2.0 Client**

```
Old URI (keep during transition):
https://lxoipgtqqsjvqqaqeohu.supabase.co/auth/v1/callback

New URI to ADD:
https://auth.sasarjan.com/auth/v1/callback
```

> ℹ️ Keep both URIs during transition. Remove the old Supabase one only after confirming the new domain works end-to-end.

---

## Summary

| Phase | What it does | Time | Cost |
|---|---|---|---|
| Phase 1 | Shows "Sasarjan" + logo instead of Supabase URL | 5 min | Free |
| Phase 2 | Removes "unverified app" Google warning | 20 min | Free |
| Phase 3 | Replaces supabase.co redirect URL with auth.sasarjan.com | 30 min | Pro plan |

**Start with Phase 1 — it's the biggest visible impact, zero cost, no code changes.**
