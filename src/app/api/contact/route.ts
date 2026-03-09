import { NextRequest, NextResponse } from "next/server";
import { storage } from "@/lib/storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const input = api.contact.submit.input.parse(body);

    // 1. Save to local storage (Supabase/Drizzle) as backup
    const inquiry = await storage.createInquiry(input);

    // 2. Forward to Frappe Cloud
    const frappeUrl = process.env.FRAPPE_URL;
    const apiKey = process.env.FRAPPE_API_KEY;
    const apiSecret = process.env.FRAPPE_API_SECRET;

    if (frappeUrl && apiKey && apiSecret) {
      const frappeResponse = await fetch(`${frappeUrl}/api/resource/TenX Inquiry`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `token ${apiKey}:${apiSecret}`,
        },
        body: JSON.stringify({
          full_name: input.name,
          email: input.email,
          phone: input.phone,
          message: input.message,
        }),
      });

      if (!frappeResponse.ok) {
        const errData = await frappeResponse.json();
        console.error("Frappe error:", errData);
        throw new Error("Failed to sync with Frappe");
      }
    }

    return NextResponse.json(inquiry, { status: 201 });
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
