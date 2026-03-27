import { NextRequest, NextResponse } from "next/server";
import { searchAllFiles } from "@/lib/markdown";

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get("q");
  if (!q || q.length < 2) {
    return NextResponse.json({ results: [] });
  }
  const results = searchAllFiles(q);
  return NextResponse.json({ results });
}
