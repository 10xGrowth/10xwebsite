# Billing & Wallet System Documentation

This guide provides an overview of the 10xGrowth platform's billing, wallet, and credit management system.

## Core Concepts

The platform uses a token-based economy (Credits) to manage user actions across different applications.

- **Wallet**: Every user has a single global wallet that tracks their credit balance, subscription plan, and status.
- **Credits**: The "currency" used to perform actions like creating profiles, posts, or circles.
- **Transactions**: Every credit deduction or refill is logged in the `wallet_transactions` table for auditability.

---

## Database Schema

### Wallets Table (`wallets`)
| Column | Type | Default | Description |
|--------|------|---------|-------------|
| `id` | UUID | Random | Unique identifier for the wallet. |
| `userId` | UUID | - | Reference to the user's `global_profiles.id`. |
| `balance` | Integer | 4 | Current credit balance. |
| `plan` | Text | 'free' | User's current plan: `free`, `tier1`, or `tier2`. |
| `subscriptionStatus` | Text | 'active' | Status of the subscription (`active`, `past_due`, `canceled`). |
| `lastRefillAt` | Timestamp | Now | When the credits were last monthly refilled. |

### Wallet Transactions Table (`wallet_transactions`)
| Column | Type | Description |
|--------|------|-------------|
| `walletId` | UUID | Reference to the user's wallet. |
| `amount` | Integer | Positive for refills/bonuses, negative for consumption. |
| `type` | Text | `consumption`, `top-up`, `bonus`, `refund`. |
| `description` | Text | Human-readable explanation of the transaction. |

---

## CreditManager Logic

The `CreditManager` class (found in `packages/db/src/credit-manager.ts`) is the central authority for all billing actions.

### 1. `canPerformAction(userId, action)`
Before any operation, call this method to check if the user has enough credits and hasn't reached their plan's limits.

**Action Types handled:**
- `CREATE_PROFILE`
- `CREATE_POST`
- `CREATE_CIRCLE`
- `CREATE_COMMENT`

### 2. `performAction(userId, action, description?)`
This method atomically checks the limits AND deducts the credits. It uses a database transaction to ensure consistency.

```ts
const result = await CreditManager.performAction(userId, 'CREATE_POST', 'Posted a new idea');
if (!result.success) {
  // Handle error (e.g., "Insufficient credits" or "Plan limit reached")
}
```

### 3. `refillMonthlyCredits(userId)`
Handles the automated monthly credit refill logic based on the user's plan.

---

## Subscription Plans & Pricing

Plans are defined in `packages/config/src/billing-config.ts`.

| Feature | Free Plan | Growth (Tier 1) | Power User (Tier 2) |
|---------|-----------|------------------|---------------------|
| **Monthly Credits** | 10 | 30 | 50 |
| **Max Profiles** | 3 | 6 | Unlimited |
| **Posts per Month** | 5 | 10 | Unlimited |
| **Comments per Day** | 10 | Unlimited | Unlimited |
| **Circles** | 2 | 5 | 10 |
| **AI Features** | No | Yes | Yes |

### Action Costs (Default)
- **Create Profile**: 1 Credit
- **Job Posting**: 2 Credits
- **Investment Posting**: 5 Credits

> [!NOTE]
> **Role-Based Rules**: Initial credits and costs can vary by profile type. For example, Investors on the Free plan are restricted from active tasks until they upgrade to Tier 1.

---

## Developer Workflows

### Modifying Rules
To change costs or limits, update `packages/config/src/billing-config.ts`. You do not need to modify the core `CreditManager` logic for simple configuration changes.

### Adding New Actions
To add a new billable action:
1. Add the action to `ActionType` in `packages/db/src/credit-manager.ts`.
2. Update the `switch` statement in `canPerformAction` to handle the new limits/costs.
