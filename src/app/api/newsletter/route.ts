import { NextRequest, NextResponse } from "next/server";
import { storage } from "@/lib/storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const input = api.newsletter.subscribe.input.parse(body);

    const existing = await storage.getSubscriberByEmail(input.email);
    if (existing) {
      return NextResponse.json(
        { message: "Email already subscribed" },
        { status: 400 }
      );
    }

    const subscriber = await storage.createSubscriber(input);
    return NextResponse.json(subscriber, { status: 201 });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json(
        { message: err.errors[0].message, field: err.errors[0].path.join(".") },
        { status: 400 }
      );
    }
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
}
