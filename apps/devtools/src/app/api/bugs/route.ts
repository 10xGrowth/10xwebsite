import { NextRequest, NextResponse } from "next/server";
import {
  readRawBugFile,
  writeBugFile,
  deleteBugFile,
  bugFileExists,
} from "@/lib/markdown";

export async function GET(req: NextRequest) {
  const slug = req.nextUrl.searchParams.get("slug");
  if (!slug) {
    return NextResponse.json({ error: "Missing slug" }, { status: 400 });
  }
  const raw = readRawBugFile(slug);
  if (raw === null) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json({ raw });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { slug, content } = body as { slug: string; content: string };
  if (!slug || !content) {
    return NextResponse.json({ error: "Missing slug or content" }, { status: 400 });
  }
  if (bugFileExists(slug)) {
    return NextResponse.json({ error: "File already exists" }, { status: 409 });
  }
  writeBugFile(slug, content);
  return NextResponse.json({ ok: true });
}

export async function PUT(req: NextRequest) {
  const body = await req.json();
  const { slug, content } = body as { slug: string; content: string };
  if (!slug || !content) {
    return NextResponse.json({ error: "Missing slug or content" }, { status: 400 });
  }
  writeBugFile(slug, content);
  return NextResponse.json({ ok: true });
}

export async function DELETE(req: NextRequest) {
  const slug = req.nextUrl.searchParams.get("slug");
  if (!slug) {
    return NextResponse.json({ error: "Missing slug" }, { status: 400 });
  }
  const deleted = deleteBugFile(slug);
  if (!deleted) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
