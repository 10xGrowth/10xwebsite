// PostToolUse hook: reminds to update devnotes when key files are modified
let data = "";
process.stdin.on("data", (chunk) => (data += chunk));
process.stdin.on("end", () => {
  try {
    const json = JSON.parse(data);
    const filePath =
      (json.tool_input && json.tool_input.file_path) ||
      (json.tool_response && json.tool_response.filePath) ||
      "";
    const f = filePath.replace(/\\/g, "/");

    let msg = "";
    if (f.includes("/packages/db/src/schema.ts")) {
      msg =
        "Reminder: schema.ts was modified. Update developer/devnotes/03-database.md AND developer/devnotes/packages/db.md. Run pnpm db:push + pnpm db:push:prod.";
    } else if (f.includes("/packages/db/src/seed.ts")) {
      msg =
        "Reminder: seed.ts was modified. Update developer/devnotes/packages/db.md. Run pnpm db:seed after db:push.";
    } else if (f.endsWith("/src/config.ts") && f.includes("/apps/")) {
      const app = f.match(/\/apps\/([^/]+)\//)?.[1] || "unknown";
      msg = `Reminder: ${app} config.ts was modified. Update developer/devnotes/apps/${app}.md if features or navLinks changed.`;
    } else if (f.includes(".env")) {
      msg =
        "Reminder: an environment file was modified. Update developer/devnotes/01-environment-variables.md.";
    } else if (f.includes("turbo.json") || f.includes("vercel.json")) {
      msg =
        "Reminder: deployment config was modified. Update developer/devnotes/02-deployment.md.";
    } else if (/\/packages\/([^/]+)\/src\//.test(f)) {
      const pkg = f.match(/\/packages\/([^/]+)\/src\//)?.[1] || "unknown";
      msg = `Reminder: @platform/${pkg} was modified. Update developer/devnotes/packages/${pkg}.md.`;
    } else if (/\/apps\/([^/]+)\/src\//.test(f) && !f.includes("/apps/devtools/")) {
      const app = f.match(/\/apps\/([^/]+)\/src\//)?.[1] || "unknown";
      msg = `Reminder: ${app} app was modified. Consider updating developer/devnotes/apps/${app}.md if this changes behavior.`;
    }

    if (msg) {
      console.log(
        JSON.stringify({
          hookSpecificOutput: {
            hookEventName: "PostToolUse",
            additionalContext:
              msg +
              " Run /update-docs to auto-update all stale documentation, or check freshness at http://localhost:3003/freshness",
          },
        })
      );
    }
  } catch (e) {
    // silently ignore parse errors
  }
});
