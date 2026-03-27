import { NextRequest, NextResponse } from "next/server";
import { db } from "@platform/db/server";
import { wallets } from "@platform/db/schema";
import { CreditManager } from "@platform/db/server";
import { or, isNull, lt } from "drizzle-orm";
import fs from 'fs';
import path from 'path';

export async function POST(req: NextRequest) {
  try {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const walletsToRefill = await db.select().from(wallets).where(
      or(
        isNull(wallets.lastRefillAt),
        lt(wallets.lastRefillAt, thirtyDaysAgo)
      )
    );

    const results: { userId: string; success: boolean; reason?: string }[] = [];
    for (const wallet of walletsToRefill) {
      try {
        const res = await CreditManager.refillMonthlyCredits(wallet.userId);
        results.push({ 
          userId: wallet.userId, 
          success: !!res.success, 
          reason: res.reason 
        });
      } catch (innerErr) {
        results.push({ 
          userId: wallet.userId, 
          success: false, 
          reason: innerErr instanceof Error ? innerErr.message : String(innerErr) 
        });
      }
    }

    return NextResponse.json({ 
      success: true, 
      processed: results.length,
      details: results 
    });

  } catch (error) {
    const errLog = `[${new Date().toISOString()}] REFILL ERROR: ${error instanceof Error ? error.stack : error}\n`;
    console.error(errLog);
    
    // Attempt local file log as well
    try {
      fs.appendFileSync('C:\\Users\\PEARL\\Downloads\\Image-Enrich\\10XGrowth2\\api_error_v2.log', errLog);
    } catch (fsErr) {
       // Ignore fs errors
    }
    
    return NextResponse.json({ 
      error: "Internal server error", 
      details: error instanceof Error ? error.message : String(error)
    }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get('userId');
    if (!userId) return NextResponse.json({ error: "Missing userId" }, { status: 400 });
    const res = await CreditManager.refillMonthlyCredits(userId);
    return NextResponse.json(res);
  } catch (error) {
    return NextResponse.json({ error: (error as Error).message }, { status: 500 });
  }
}
