import { parseSchema } from "@/lib/schema-parser";
import { Database, Key, ArrowRight } from "lucide-react";

const TYPE_COLORS: Record<string, string> = {
  text: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  uuid: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
  serial: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  integer: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  timestamp: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
  boolean: "bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400",
  jsonb: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400",
};

export default function SchemaPage() {
  const tables = parseSchema();

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Database className="h-6 w-6 text-primary" />
        <div>
          <h1 className="text-2xl font-bold">Database Schema</h1>
          <p className="text-sm text-muted-foreground">
            {tables.length} tables in packages/db/src/schema.ts
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {tables.map((table) => (
          <div
            key={table.name}
            id={table.name}
            className="bg-card border border-border rounded-lg overflow-hidden"
          >
            {/* Table header */}
            <div className="px-4 py-3 bg-muted/50 border-b border-border">
              <div className="font-semibold text-sm">{table.name}</div>
              <div className="text-xs text-muted-foreground font-mono">{table.dbName}</div>
            </div>

            {/* Columns */}
            <div className="divide-y divide-border">
              {table.columns.map((col) => (
                <div
                  key={col.name}
                  className="px-4 py-2 flex items-center gap-2 text-sm"
                >
                  {/* PK indicator */}
                  {col.isPrimaryKey ? (
                    <Key className="h-3 w-3 text-amber-500 shrink-0" />
                  ) : (
                    <div className="w-3 shrink-0" />
                  )}

                  {/* Column name */}
                  <span className="font-mono text-xs flex-1 min-w-0 truncate">
                    {col.name}
                  </span>

                  {/* Type badge */}
                  <span
                    className={`px-1.5 py-0.5 rounded text-[10px] font-medium shrink-0 ${
                      TYPE_COLORS[col.type] || "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {col.type}
                  </span>

                  {/* Nullable */}
                  {col.nullable && (
                    <span className="text-[10px] text-muted-foreground shrink-0">null</span>
                  )}

                  {/* Default */}
                  {col.defaultValue && (
                    <span className="text-[10px] text-muted-foreground shrink-0 max-w-[80px] truncate" title={`default: ${col.defaultValue}`}>
                      ={col.defaultValue}
                    </span>
                  )}

                  {/* FK reference */}
                  {col.references && (
                    <a
                      href={`#${col.references.split(".")[0]}`}
                      className="flex items-center gap-0.5 text-[10px] text-primary hover:underline shrink-0"
                      title={`References ${col.references}`}
                    >
                      <ArrowRight className="h-2.5 w-2.5" />
                      {col.references}
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {tables.length === 0 && (
        <div className="text-center py-20 text-muted-foreground">
          <p>Could not find or parse packages/db/src/schema.ts</p>
        </div>
      )}
    </div>
  );
}
