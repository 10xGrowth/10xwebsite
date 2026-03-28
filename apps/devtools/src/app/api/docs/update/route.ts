import { NextRequest, NextResponse } from "next/server";
import { execSync } from "child_process";
import path from "path";
import fs from "fs";
import { checkFreshness } from "@/lib/freshness";

const REPO_ROOT = path.join(process.cwd(), "../..");
const SCRIPTS_DIR = path.join(REPO_ROOT, "scripts");

interface DocUpdate {
  docPath: string;
  sourceLabel: string;
  category: string;
  status: "stale" | "missing-doc";
  generatorData: unknown;
}

function runGenerator(script: string, args: string[] = []): unknown {
  try {
    const cmd = `node ${path.join(SCRIPTS_DIR, script)} ${args.join(" ")}`;
    const result = execSync(cmd, {
      cwd: REPO_ROOT,
      encoding: "utf-8",
      timeout: 15000,
    });
    return JSON.parse(result);
  } catch (err) {
    return { error: err instanceof Error ? err.message : "Generator failed" };
  }
}

/**
 * POST /api/docs/update
 * Body: { targets?: string[] } — optional filter by category or docPath
 * Returns structured data for each stale doc that needs updating.
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const targets = (body as { targets?: string[] }).targets;

    // Get freshness entries
    let entries = checkFreshness().filter(
      (e) => e.status === "stale" || e.status === "missing-doc"
    );

    // Filter if targets specified
    if (targets && targets.length > 0) {
      entries = entries.filter(
        (e) =>
          targets.includes(e.category) ||
          targets.includes(e.docPath) ||
          targets.some((t) => e.sourceLabel.toLowerCase().includes(t.toLowerCase()))
      );
    }

    const updates: DocUpdate[] = [];

    for (const entry of entries) {
      let generatorData: unknown = null;
      const cat = entry.category as string;

      if (cat === "schema") {
        generatorData = runGenerator("doc-generators/schema-doc.mjs");
      } else if (cat === "package") {
        const pkgMatch = entry.sourcePath.match(/packages\/([^/]+)/);
        if (pkgMatch) {
          generatorData = runGenerator("doc-generators/package-doc.mjs", [pkgMatch[1]]);
        }
      } else if (cat === "backlog") {
        const areaMatch = entry.docPath.match(/backlog\/([^.]+)\.md/);
        if (areaMatch) {
          generatorData = runGenerator("doc-generators/backlog-doc.mjs", [areaMatch[1]]);
        }
      } else if (cat === "app") {
        const appMatch = entry.sourcePath.match(/apps\/([^/]+)/);
        if (appMatch) {
          const configPath = path.join(REPO_ROOT, "apps", appMatch[1], "src", "config.ts");
          generatorData = {
            app: appMatch[1],
            configExists: fs.existsSync(configPath),
            srcPath: entry.sourcePath,
          };
        }
      }

      updates.push({
        docPath: entry.docPath,
        sourceLabel: entry.sourceLabel,
        category: entry.category,
        status: entry.status as "stale" | "missing-doc",
        generatorData,
      });
    }

    return NextResponse.json({ updates, count: updates.length });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to check docs";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
