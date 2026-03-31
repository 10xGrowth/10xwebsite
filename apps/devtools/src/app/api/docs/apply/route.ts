import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const DEVELOPER_DIR = path.join(process.cwd(), "../../developer");

interface ApplyUpdate {
  docPath: string;
  content: string;
}

/**
 * POST /api/docs/apply
 * Body: { updates: [{ docPath, content }] }
 * Writes the provided content to each doc file.
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const updates = (body as { updates: ApplyUpdate[] }).updates;

    if (!updates || !Array.isArray(updates)) {
      return NextResponse.json({ error: "Missing updates array" }, { status: 400 });
    }

    const results: { docPath: string; status: "written" | "error"; error?: string }[] = [];

    for (const update of updates) {
      try {
        // Ensure docPath starts with "developer/" for safety
        if (!update.docPath.startsWith("developer/")) {
          results.push({
            docPath: update.docPath,
            status: "error",
            error: "Invalid path: must start with developer/",
          });
          continue;
        }

        const absPath = path.join(path.dirname(DEVELOPER_DIR), update.docPath);
        const dir = path.dirname(absPath);

        if (!fs.existsSync(dir)) {
          fs.mkdirSync(dir, { recursive: true });
        }

        fs.writeFileSync(absPath, update.content, "utf-8");
        results.push({ docPath: update.docPath, status: "written" });
      } catch (err) {
        results.push({
          docPath: update.docPath,
          status: "error",
          error: err instanceof Error ? err.message : "Write failed",
        });
      }
    }

    const written = results.filter((r) => r.status === "written").length;
    const errors = results.filter((r) => r.status === "error").length;

    return NextResponse.json({ results, written, errors });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to apply updates";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
