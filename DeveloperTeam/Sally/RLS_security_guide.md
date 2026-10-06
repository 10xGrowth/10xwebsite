# Row Level Security (RLS) Documentation

This document provides a comprehensive guide to the Row Level Security (RLS) implementation for your project. RLS is critical for ensuring that users can only access the data they are authorized to see.

## 1. Why we use RLS
In Supabase, the database is exposed via a REST API (PostgREST). Without RLS, anyone with your `public_anon_key` could potentially read or delete any data from your tables. 
- **Security**: Protects private user data (wallets, chats, notifications).
- **Integrity**: Ensures users can only edit their own posts and profiles.
- **Compliance**: Meets standard security requirements flagged by the Supabase "Security Advisor."

---

## 2. The Core Components

### The Admin Helper Function
We created a custom SQL function to identify administrators. This makes our policies cleaner and ensures admins are never locked out of data.
```sql
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.global_profiles
    WHERE id = auth.uid() AND is_admin = TRUE
  );
$$ LANGUAGE sql SECURITY DEFINER;
```

### Policy Categories
We grouped your 28 tables into four main security categories:

1. **Public Read-Only**: Anyone can view (e.g., `apps`, `profile_types`), but only admins can edit.
2. **Community (Public Read, Owner Write)**: Everyone can see the content (e.g., `posts`, `comments`, `likes`), but only the creator can edit/delete.
3. **Private (Owner Only)**: Only the user who owns the data can see it (e.g., `wallets`, `bookmarks`, `chat_sessions`).
4. **Submission (Insert Only)**: Anyone can send data (e.g., `inquiries`, `subscribers`), but only admins can read the results.

---

## 3. How to Activate RLS for New Tables
If you create a new table in the future, follow these two steps in the **SQL Editor**:

### Step A: Enable RLS
```sql
ALTER TABLE public.your_new_table_name ENABLE ROW LEVEL SECURITY;
```
> [!CAUTION]
> Once you run this, the table becomes **invisible** to the frontend until you add a policy.

### Step B: Add a Policy (Choose one template)

**Template 1: Public Read, Owner Manage**
*Use for: Social content like posts, comments, or news.*
```sql
CREATE POLICY "Public Read" ON public.your_table FOR SELECT USING (true);
CREATE POLICY "Owner Manage" ON public.your_table FOR ALL USING (auth.uid() = user_id OR is_admin());
```

**Template 2: Private (Owner Only)**
*Use for: Personal settings, private messages, or history.*
```sql
CREATE POLICY "Owner Only" ON public.your_table FOR ALL USING (auth.uid() = user_id OR is_admin());
```

---

## 4. How to Change Existing Policies
If you need to update a policy (for example, to allow Circle Creators to see more data):

1. **Identify the policy name**: You can see names in the Supabase Dashboard under **Authentication -> Policies**.
2. **Drop the old policy**:
   ```sql
   DROP POLICY "Owner Only" ON public.wallet_transactions;
   ```
3. **Create the new policy**:
   ```sql
   CREATE POLICY "Owner Only" ON public.wallet_transactions
   FOR ALL USING (
     EXISTS (SELECT 1 FROM public.wallets WHERE id = wallet_id AND user_id = auth.uid()) 
     OR is_admin()
   );
   ```

---

## 5. Common Pitfalls & Troubleshooting
- **Missing `user_id`**: If a table doesn't have a `user_id` column, you must "join" to a table that does (see the `wallet_transactions` example above).
- **Infinite Loops**: Avoid using a table in its own policy without careful logic (e.g., checking `global_profiles` while inside a `global_profiles` policy).
- **Service Role**: Remember that your Next.js backend (using the `service_role` key or a direct connection) **bypasses** RLS. RLS only applies to the `authenticated` and `anon` roles.

Prevention from password leaks:
In supabase, go to authentication --> attack protection --> Enable prevent use of leaked passwords.