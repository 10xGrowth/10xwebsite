import { NextRequest, NextResponse } from "next/server";
import { api } from "@platform/api-contract";
import { z } from "zod";
import { storage } from "@platform/db/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const input = api.contact.submit.input.parse(body);

    await storage.createInquiry(input);

    return NextResponse.json({
      message: "Inquiry submitted successfully",
      name: input.name
    }, { status: 201 });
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
