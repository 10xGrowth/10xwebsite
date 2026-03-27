import fs from "fs";
import path from "path";
import type { SchemaTable, SchemaColumn } from "./types";

const SCHEMA_PATH = path.join(process.cwd(), "../../packages/db/src/schema.ts");

export function parseSchema(): SchemaTable[] {
  if (!fs.existsSync(SCHEMA_PATH)) return [];

  const source = fs.readFileSync(SCHEMA_PATH, "utf-8");
  const tables: SchemaTable[] = [];

  // Match: export const varName = pgTable("sql_name", { ...columns });
  const tableRegex = /export const (\w+)\s*=\s*pgTable\(\s*"([^"]+)"\s*,\s*\{([\s\S]*?)\}\s*\);/g;
  let tableMatch: RegExpExecArray | null;

  while ((tableMatch = tableRegex.exec(source)) !== null) {
    const [, exportName, dbName, columnsBlock] = tableMatch;
    const columns = parseColumns(columnsBlock);
    tables.push({ name: exportName, dbName, columns });
  }

  return tables;
}

function parseColumns(block: string): SchemaColumn[] {
  const columns: SchemaColumn[] = [];

  // Match each column line: fieldName: type("db_name")...
  // We split by lines and look for lines matching the column pattern
  const lines = block.split("\n");

  for (const line of lines) {
    const trimmed = line.trim();
    // Skip comments and empty lines
    if (!trimmed || trimmed.startsWith("//")) continue;

    // Match: columnName: type("db_column_name")
    const colMatch = trimmed.match(/^(\w+)\s*:\s*(serial|text|uuid|timestamp|boolean|jsonb|integer)\s*\(\s*"([^"]+)"\s*\)/);
    if (!colMatch) continue;

    const [, name, type] = colMatch;
    const rest = trimmed;

    const isPrimaryKey = rest.includes(".primaryKey()");
    const isNotNull = rest.includes(".notNull()");
    const nullable = !isPrimaryKey && !isNotNull;

    // Extract default value
    let defaultValue: string | null = null;
    if (rest.includes(".defaultNow()")) {
      defaultValue = "now()";
    } else if (rest.includes(".defaultRandom()")) {
      defaultValue = "random()";
    } else {
      const defaultMatch = rest.match(/\.default\(([^)]+)\)/);
      if (defaultMatch) {
        defaultValue = defaultMatch[1].replace(/"/g, "").replace(/'/g, "");
      }
    }

    // Extract references
    let references: string | null = null;
    const refMatch = rest.match(/\.references\(\s*\(\)\s*=>\s*(\w+)\.(\w+)/);
    if (refMatch) {
      references = `${refMatch[1]}.${refMatch[2]}`;
    }

    columns.push({
      name,
      type,
      nullable,
      defaultValue,
      isPrimaryKey,
      references,
    });
  }

  return columns;
}
