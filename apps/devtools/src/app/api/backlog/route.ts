import { NextRequest, NextResponse } from "next/server";
import {
  readRawBacklogFile,
  writeBacklogFile,
  deleteBacklogFileOnDisk,
  backlogFileExists,
} from "@/lib/markdown";

// GET /api/backlog?slug=auth — read raw file content
export async function GET(req: NextRequest) {
  const slug = req.nextUrl.searchParams.get("slug");
  if (!slug) {
    return NextResponse.json({ error: "Missing slug" }, { status: 400 });
  }
  const raw = readRawBacklogFile(slug);
  if (raw === null) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json({ raw });
}

// POST /api/backlog — create new file
export async function POST(req: NextRequest) {
  const body = await req.json();
  const { slug, content } = body as { slug: string; content: string };
  if (!slug || !content) {
    return NextResponse.json({ error: "Missing slug or content" }, { status: 400 });
  }
  if (backlogFileExists(slug)) {
    return NextResponse.json({ error: "File already exists" }, { status: 409 });
  }
  writeBacklogFile(slug, content);
  return NextResponse.json({ ok: true });
}

// PUT /api/backlog — update existing file
export async function PUT(req: NextRequest) {
  const body = await req.json();
  const { slug, content } = body as { slug: string; content: string };
  if (!slug || !content) {
    return NextResponse.json({ error: "Missing slug or content" }, { status: 400 });
  }
  writeBacklogFile(slug, content);
  return NextResponse.json({ ok: true });
}

// DELETE /api/backlog?slug=auth — delete file
export async function DELETE(req: NextRequest) {
  const slug = req.nextUrl.searchParams.get("slug");
  if (!slug) {
    return NextResponse.json({ error: "Missing slug" }, { status: 400 });
  }
  const deleted = deleteBacklogFileOnDisk(slug);
  if (!deleted) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
