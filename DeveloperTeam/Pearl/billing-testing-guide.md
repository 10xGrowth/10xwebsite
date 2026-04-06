# 🧪 Billing System Testing Guide

Use this data to verify that the **CreditManager** is correctly enforcing your plan limits.

---

## 🏃 Phase 1: Hit Profile Limits (Free Plan)

The **Free plan** allows a maximum of **3 profiles**.

### Use this Data to Create 4 Profiles:

1. **Profile 1**: Name: `AJ Starter`, Type: `student`
2. **Profile 2**: Name: `AJ Professional`, Type: `professional`
3. **Profile 3**: Name: `AJ Founder`, Type: `entrepreneur`
   - *Result: All 3 should create successfully.*
4. **Profile 4**: Name: `AJ Investor`, Type: `investor`
   - *Result: Should fail with a "Limit Reached" message or blocking UI.*

---

## ✍️ Phase 2: Hit Community Post Limits (Free Plan)

The **Free plan** allows **5 posts per month**.

### Use this Data to Create 6 Posts:

1. **Post 1**: `My First Thought` - "Learning the ropes!"
2. **Post 3**: `Growth Mindset` - "10x is better than 2x."
3. **Post 3**: `Tech Stack` - "Turborepo is amazing."
4. **Post 4**: `Marketing Tip` - "Focus on your first 10 customers."
5. **Post 5**: `AI Future` - "Agents are here to stay."
6. **Post 6**: `The Limit Test` - "This should trigger the gatekeeper."
   - *Result: Post 6 should be blocked by the server-side CreditManager.*

---

## 🛡️ Phase 3: Investor Restrictions (Browse-Only)

1. **Switch to an Investor Profile** (ensure it's on the Free plan).
2. **Try to Create a Post**:
   - *Result: Even if you have "Credits" left, the Investor plan is restricted from active engagement. You should be blocked from posting.*

---

## 🔄 How to "Cheat" During Testing

If you want to keep testing without waiting a month, use these "God Mode" URLs in your browser (replacing `[userId]` with your UUID from the dashboard):

- **Upgrade to Pro (Instant)**: `POST /api/billing/upgrade { "userId": "[ID]", "planId": "pro" }`
- **Force Credit Refill**: `GET http://localhost:3000/api/billing/refill?userId=[ID]` (This bypasses the 30-day check for testing).

---

> [!TIP]
> You can find your User ID (UUID) in the Dashboard URL or by checking the `global_profiles` table in Supabase.
