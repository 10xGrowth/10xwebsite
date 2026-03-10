import { NextRequest, NextResponse } from "next/server";
import { api } from "@platform/api-contract";
import { z } from "zod";
import { storage } from "@platform/db/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const input = api.newsletter.subscribe.input.parse(body);

    const existing = await storage.getSubscriberByEmail(input.email);
    if (existing) {
      return NextResponse.json({ message: "Already subscribed" }, { status: 200 });
    }

    await storage.createSubscriber(input);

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
