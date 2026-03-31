import { COMMAND_GROUPS } from "@/lib/commands";
import { CopyButton } from "@/components/CopyButton";
import { Terminal, Database, Hammer, GitBranch, KeyRound } from "lucide-react";

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  Development: <Terminal className="h-4 w-4" />,
  Database: <Database className="h-4 w-4" />,
  Build: <Hammer className="h-4 w-4" />,
  "Git & Deploy": <GitBranch className="h-4 w-4" />,
  "Environment Variables": <KeyRound className="h-4 w-4" />,
};

export default function CommandsPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-3">
        <Terminal className="h-6 w-6 text-primary" />
        <div>
          <h1 className="text-2xl font-bold">Commands & Scripts</h1>
          <p className="text-sm text-muted-foreground">
            Common commands for development, database, build, and deployment
          </p>
        </div>
      </div>

      {COMMAND_GROUPS.map((group) => (
        <div key={group.category}>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-primary">
              {CATEGORY_ICONS[group.category] || <Terminal className="h-4 w-4" />}
            </span>
            <h2 className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
              {group.category}
            </h2>
          </div>

          <div className="bg-card border border-border rounded-lg divide-y divide-border">
            {group.commands.map((cmd) => (
              <div
                key={cmd.command}
                className="flex items-center gap-3 px-4 py-3"
              >
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium">{cmd.label}</div>
                  {cmd.description && (
                    <div className="text-xs text-muted-foreground mt-0.5">
                      {cmd.description}
                    </div>
                  )}
                </div>
                <code className="text-xs font-mono bg-muted/50 px-2.5 py-1 rounded border border-border text-muted-foreground max-w-[300px] truncate shrink-0">
                  {cmd.command}
                </code>
                <CopyButton text={cmd.command} />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
