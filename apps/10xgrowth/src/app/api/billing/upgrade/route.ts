import { NextRequest, NextResponse } from "next/server";
import { db } from "@platform/db/server";
import { wallets, walletTransactions } from "@platform/db/schema";
import { eq } from "drizzle-orm";
import { SUBSCRIPTION_PLANS } from "@platform/config";


export async function POST(req: NextRequest) {
  try {
    const { userId, planId } = await req.json();

    if (!userId || !planId) {
      return NextResponse.json({ error: "Missing userId or planId" }, { status: 400 });
    }

    // Map plan IDs (free, pro, enterprise)
    const validPlans = Object.values(SUBSCRIPTION_PLANS).map(p => p.id);
    if (!validPlans.includes(planId)) {
      return NextResponse.json({ error: "Invalid plan ID" }, { status: 400 });
    }

    // Find the internal key (e.g., 'tier1') from the plan ID ('pro')
    const planKey = Object.entries(SUBSCRIPTION_PLANS).find(([_, p]) => p.id === planId)?.[0];
    const planDetails = (SUBSCRIPTION_PLANS as any)[planKey || 'free'];

    // Update the wallet
    const updatedWallet = await db.update(wallets)
      .set({ 
        plan: planKey || 'free',
        subscriptionStatus: 'active',
        lastRefillAt: new Date(),
        updatedAt: new Date()
      })
      .where(eq(wallets.userId, userId))
      .returning();

    if (updatedWallet.length === 0) {
      // Create wallet if it doesn't exist (though it should)
      await db.insert(wallets).values({
        userId,
        plan: planKey || 'free',
        balance: planDetails.credits,
        subscriptionStatus: 'active',
      });
    }

    // Add a transaction record
    const walletId = updatedWallet[0]?.id || (await db.query.wallets.findFirst({ where: eq(wallets.userId, userId) }))?.id;
    if (walletId) {
      await db.insert(walletTransactions).values({
        walletId,
        amount: planDetails.credits,
        type: "top-up",
        description: `Upgraded to ${planDetails.name} (Test Mode)`,
      });
    }

    return NextResponse.json({ 
      success: true, 
      plan: planId,
      message: `Successfully upgraded to ${planDetails.name}`
    });

  } catch (error) {
    console.error("Upgrade API error:", error);
    const errorMessage = error instanceof Error ? error.message : "Internal Server Error";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
