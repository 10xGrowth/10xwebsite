import { NextRequest, NextResponse } from "next/server";
import {
  readRawMarkdownFile,
  writeDevnoteFile,
  deleteDevnoteFile,
  devnoteFileExists,
} from "@/lib/markdown";

// GET /api/devnotes?slug=packages/db — read raw file content
export async function GET(req: NextRequest) {
  const slugParam = req.nextUrl.searchParams.get("slug");
  if (!slugParam) {
    return NextResponse.json({ error: "Missing slug" }, { status: 400 });
  }
  const slugParts = slugParam.split("/");
  const raw = readRawMarkdownFile(slugParts);
  if (raw === null) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json({ raw });
}

// POST /api/devnotes — create new file
export async function POST(req: NextRequest) {
  const body = await req.json();
  const { slug, content } = body as { slug: string; content: string };
  if (!slug || !content) {
    return NextResponse.json({ error: "Missing slug or content" }, { status: 400 });
  }
  const slugParts = slug.split("/");
  if (devnoteFileExists(slugParts)) {
    return NextResponse.json({ error: "File already exists" }, { status: 409 });
  }
  writeDevnoteFile(slugParts, content);
  return NextResponse.json({ ok: true });
}

// PUT /api/devnotes — update existing file
export async function PUT(req: NextRequest) {
  const body = await req.json();
  const { slug, content } = body as { slug: string; content: string };
  if (!slug || !content) {
    return NextResponse.json({ error: "Missing slug or content" }, { status: 400 });
  }
  const slugParts = slug.split("/");
  writeDevnoteFile(slugParts, content);
  return NextResponse.json({ ok: true });
}

// DELETE /api/devnotes?slug=packages/db — delete file
export async function DELETE(req: NextRequest) {
  const slugParam = req.nextUrl.searchParams.get("slug");
  if (!slugParam) {
    return NextResponse.json({ error: "Missing slug" }, { status: 400 });
  }
  const slugParts = slugParam.split("/");
  const deleted = deleteDevnoteFile(slugParts);
  if (!deleted) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
