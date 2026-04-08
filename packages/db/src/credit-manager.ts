import { db } from "./db";
import * as schema from "./schema";
import { eq, and, gte, count, sql } from "drizzle-orm";
import { SUBSCRIPTION_PLANS, getBillingRules } from "@platform/config";


export type ActionType = 'CREATE_PROFILE' | 'CREATE_POST' | 'CREATE_CIRCLE' | 'APPLY_JOB' | 'CREATE_COMMENT';


export class CreditManager {
  /**
   * Checks if a user can perform a specific action based on their plan limits and credit balance.
   */
  static async canPerformAction(userId: string, action: ActionType) {
    let wallet = await db.query.wallets.findFirst({
      where: eq(schema.wallets.userId, userId),
    });

    // If no wallet, assume default 'free' plan for the check
    const planKey = (wallet?.plan as keyof typeof SUBSCRIPTION_PLANS) || 'free';
    const plan = SUBSCRIPTION_PLANS[planKey];
    
    // 0. Special Case: Investor on Free Plan
    // Get the user's primary profile type
    const primaryProfile = await db.query.userProfiles.findFirst({
      where: and(eq(schema.userProfiles.userId, userId), eq(schema.userProfiles.isPrimary, true)),
      with: { profile_type: true }
    });
    
    const profileType = (primaryProfile as any)?.profile_type?.slug;
    if (profileType === 'investor' && planKey === 'free') {
      return { allowed: false, reason: "Investors on the Free plan cannot perform active tasks. Please upgrade to Tier 1.", cost: 0 };
    }

    const rules = getBillingRules(profileType, planKey);

    
    // 1. Check Plan Limits
    switch (action) {
      case 'CREATE_PROFILE': {
        const profileCountResult = await db.select({ value: count() }).from(schema.userProfiles).where(eq(schema.userProfiles.userId, userId));
        const currentProfiles = profileCountResult[0].value;
        if (currentProfiles >= plan.limits.profiles) {
          return { allowed: false, reason: `Plan limit reached: Max ${plan.limits.profiles} profiles.`, cost: 0 };
        }
        return { allowed: true, cost: rules.costs.profile || 1 };
      }

      case 'CREATE_POST': {
        const startOfMonth = new Date();
        startOfMonth.setDate(1);
        startOfMonth.setHours(0, 0, 0, 0);

        const postCountResult = await db.select({ value: count() })
          .from(schema.posts)
          .where(and(
            eq(schema.posts.userId, userId),
            gte(schema.posts.createdAt, startOfMonth)
          ));
        
        const monthlyPosts = postCountResult[0].value;
        if (monthlyPosts >= plan.limits.postsPerMonth) {
          return { allowed: false, reason: `Plan limit reached: Max ${plan.limits.postsPerMonth} posts per month.`, cost: 0 };
        }
        return { allowed: true, cost: rules.costs.post || 0 };
      }

      case 'CREATE_CIRCLE': {
        const circleCountResult = await db.select({ value: count() }).from(schema.circles).where(eq(schema.circles.creatorId, userId));
        const currentCircles = circleCountResult[0].value;
        if (currentCircles >= plan.limits.circles) {
          return { allowed: false, reason: `Plan limit reached: Max ${plan.limits.circles} circles.`, cost: 0 };
        }
        return { allowed: true, cost: rules.costs.circle || 0 };
      }

      case 'CREATE_COMMENT': {
        const startOfDay = new Date();
        startOfDay.setHours(0, 0, 0, 0);

        const commentCountResult = await db.select({ value: count() })
          .from(schema.comments)
          .where(and(
            eq(schema.comments.userId, userId),
            gte(schema.comments.createdAt, startOfDay)
          ));
        
        const dailyComments = commentCountResult[0].value;
        if (dailyComments >= plan.limits.commentsPerDay) {
          return { allowed: false, reason: `Plan limit reached: Max ${plan.limits.commentsPerDay} comments per day.`, cost: 0 };
        }
        return { allowed: true, cost: 0 }; // Comments are currently free
      }


      default:
        return { allowed: true, cost: 0 };
    }
  }

  /**
   * Atomically checks limits and deducts credits for an action.
   */
  static async performAction(userId: string, action: ActionType, description?: string) {
    const check = await this.canPerformAction(userId, action);
    if (!check.allowed) return { success: false, reason: check.reason };

    let wallet = await db.query.wallets.findFirst({
      where: eq(schema.wallets.userId, userId),
    });

    // If no wallet, create one with default initial credits
    if (!wallet) {
      try {
        const rules = getBillingRules();
        const [newWallet] = await db.insert(schema.wallets).values({
          userId,
          balance: rules.initialCredits,
          plan: "free",
        }).returning();
        
        await db.insert(schema.walletTransactions).values({
          walletId: newWallet.id,
          amount: rules.initialCredits,
          type: "bonus",
          description: "Welcome credits (Auto-created)",
        });
        
        wallet = newWallet;
      } catch (error) {
        console.error("Failed to auto-create wallet:", error);
        return { success: false, reason: "Wallet setup failed" };
      }
    }

    if (check.cost > 0 && wallet.balance < check.cost) {
      return { success: false, reason: "Insufficient credits" };
    }

    // Execute deduction
    try {
      await db.transaction(async (tx: any) => {
        if (check.cost > 0) {
          await tx.update(schema.wallets)
            .set({ 
              balance: wallet.balance - check.cost,
              updatedAt: new Date()
            })
            .where(eq(schema.wallets.id, wallet.id));

          await tx.insert(schema.walletTransactions).values({
            walletId: wallet.id,
            amount: -check.cost,
            type: "consumption",
            description: description || `Credits used for ${action.toLowerCase().replace('_', ' ')}`,
          });
        }
      });

      return { success: true, balance: wallet.balance - check.cost };
    } catch (error) {
      console.error("Credit deduction failed:", error);
      return { success: false, reason: "Transaction failed" };
    }
  }

  /**
   * Refills credits based on the user's current plan.
   * To be called by the monthly cron job.
   */
  static async refillMonthlyCredits(userId: string) {
    // 1. Get Wallet
    try {
      const wallet = await db.query.wallets.findFirst({
        where: eq(schema.wallets.userId, userId)
      });

      if (!wallet) {
        console.error(`Refill failed: Wallet not found for user ${userId}`);
        return { success: false, reason: "Wallet not found" };
      }

      // 2. Determine Plan
      const planKey = (wallet.plan as keyof typeof SUBSCRIPTION_PLANS) || 'free';
      const plan = SUBSCRIPTION_PLANS[planKey];

      if (!plan || !plan.credits) {
        return { success: true, reason: "No refill for this plan" };
      }

      await db.transaction(async (tx: any) => {
        const currentBalance = wallet.balance || 0;
        await tx.update(schema.wallets)
          .set({ 
            balance: currentBalance + plan.credits,
            lastRefillAt: new Date(),
            updatedAt: new Date()
          })
          .where(eq(schema.wallets.id, wallet.id));

        await tx.insert(schema.walletTransactions).values({
          walletId: wallet.id,
          amount: plan.credits,
          type: "top-up",
          description: `Monthly credit refill (${plan.name})`,
        });
      });



      return { success: true };
    } catch (error) {
      return { success: false, reason: "Refill failed" };
    }
  }
}
