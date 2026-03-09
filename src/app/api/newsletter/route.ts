import { NextRequest, NextResponse } from "next/server";
import { api } from "@shared/routes";
import { z } from "zod";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const input = api.newsletter.subscribe.input.parse(body);

    // Forward to Frappe Cloud
    const frappeUrl = process.env.FRAPPE_URL;
    const apiKey = process.env.FRAPPE_API_KEY;
    const apiSecret = process.env.FRAPPE_API_SECRET;

    if (!frappeUrl || !apiKey || !apiSecret) {
      throw new Error("Frappe configuration missing");
    }

    const frappeResponse = await fetch(`${frappeUrl}/api/resource/TenX Subscriber`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `token ${apiKey}:${apiSecret}`,
      },
      body: JSON.stringify({
        email: input.email,
      }),
    });

    if (!frappeResponse.ok) {
      const errData = await frappeResponse.json();
      console.error("Frappe error:", errData);
      // If the subscriber already exists (409 Conflict), we can consider it a success or return 409
      if (frappeResponse.status !== 409) {
        throw new Error("Failed to sync with Frappe");
      }
    }

    return NextResponse.json({ message: "Subscribed successfully" }, { status: 201 });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json(
        { message: err.errors[0].message, field: err.errors[0].path.join(".") },
        { status: 400 }
      );
    }
    const errorMessage = err instanceof Error ? err.message : "Internal Server Error";
    return NextResponse.json({ message: errorMessage }, { status: 500 });
  }
}
