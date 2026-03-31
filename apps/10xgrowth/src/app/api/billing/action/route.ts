import { NextRequest, NextResponse } from "next/server";
import { CreditManager, ActionType } from "@platform/db/server";

export async function POST(req: NextRequest) {
  try {
    const { userId, action, description } = await req.json();

    if (!userId || !action) {
      return NextResponse.json({ error: "Missing userId or action" }, { status: 400 });
    }

    // Call the centralized CreditManager to check and deduct
    const result = await CreditManager.performAction(userId, action as ActionType, description);

    if (result.success) {
      return NextResponse.json({ 
        success: true, 
        balance: result.balance,
        message: `Action '${action}' authorized and processed.`
      });
    } else {
      return NextResponse.json({ 
        success: false, 
        reason: result.reason 
      }, { status: 403 }); // Forbidden due to limits/credits
    }

  } catch (error) {
    console.error("Billing action API error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
