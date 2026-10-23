import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { contactSchema } from "@/lib/forms";
import { createNotionSubmission } from "@/lib/notion";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const input = contactSchema.parse(body);

    await createNotionSubmission({
      type: input.subject || "Contact",
      name: input.name,
      email: input.email,
      phone: input.phone,
      message: input.message,
    });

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
