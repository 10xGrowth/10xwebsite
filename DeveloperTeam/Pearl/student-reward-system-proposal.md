# 🧠 Student Reward System: "Earn & Spend" Hybrid Model

> [!NOTE]
> **Status**: Idea / Proposal (Not yet implemented)
> This document outlines a gamification strategy to increase student engagement by allowing them to earn credits through platform activity rather than direct payment.

---

## 🎯 Core Philosophy

Students often have more time than capital, while Investors and Entrepreneurs have capital but need high-quality engagement. 

- **Students**: Earn credits by contributing value (tasks, courses, projects).
- **Investors/Entrepreneurs**: Spend credits to access talent and visibility.

---

## 🧩 The System Model

### 👨‍🎓 Students: The "Earners"
Instead of "Free Plan" restrictions, students can earn their way to premium features:
- **Earn credits by**: Completing courses, submitting projects, finishing internships, or maintaining weekly activity.
- **Spend credits on**: Creating specialized profiles, using AI tools, or accessing premium features.

### 💼 Investors & Entrepreneurs: The "Spenders"
- **Obtain credits by**: Monthly subscriptions or one-time top-ups.
- **Spend credits on**: Messaging students, viewing advanced analytics, or boosting post visibility.

---

## 🧾 Reward Tasks & Credit Values (Draft)

| Task | Estimated Reward |
| :--- | :--- |
| **Complete Profile** | +5 Credits |
| **Complete Course** | +10 Credits |
| **Submit Project** | +15 Credits |
| **Internship Completion** | +30 Credits |
| **Weekly Active Streak** | +5 Credits |
| **Daily Login Bonus** | +1 Credit |

---

## ⚙️ Proposed Implementation

### 1. Database Schema Update
Currently, the `wallets` table has a single `balance`. The proposal is to split this or track sources:
- `earned_credits`: Non-purchasable, reward-based.
- `purchased_credits`: Paid-for, full power.

### 2. Transaction Logic
When a billable action occurs:
1. Always check/deduct from `earned_credits` first.
2. If zero, deduct from `purchased_credits`.

### 3. Reward Triggers
Implement a global hook system:
```ts
function onTaskCompleted(userId, taskName) {
  const reward = getRewardValue(taskName);
  addCredits(userId, reward, "REWARD");
}
```

---

## ⚠️ Important Rules for Balance

1. **Abuse Prevention**: Add verification steps for "projects" and "internships" before credits are released to prevent spam.
2. **Usage Limits**: Earned credits might be restricted from "Spammy" actions (e.g., cannot use earned credits to mass-message investors).
3. **Expiry**: Earned credits could expire after 60 days to encourage consistent platform usage.
4. **Monthly Cap**: Limit total earnable credits per month to maintain the value of the "Purchased" tier.

---

## 📊 UI Requirements

- **Student Dashboard**: A new "Earn Credits" section with a progress bar for current tasks.
- **Wallet Detail**: Clear breakdown showing "Earned" vs "Purchased" balances and transaction history categorized by `Reward` or `Purchase`.
- **Engagement Notifications**: "You've earned 10 credits for completing that course! 🚀"

---

## 🚀 Next Steps for Implementation

1. **Refine Database**: Update `wallets` schema to support credit types.
2. **Backend Hooks**: Integrate `addCredits` calls into the Course and Project modules.
3. **UI/UX Mockups**: Design the reward tracking interface for the dashboard.
