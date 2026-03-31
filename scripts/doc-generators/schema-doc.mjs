/**
 * Parses packages/db/src/schema.ts and outputs structured JSON.
 * Used by /update-docs slash command and DevTools API.
 *
 * Usage: node scripts/doc-generators/schema-doc.mjs
 * Output: { tables: [...], enums: [...], zodSchemas: [...], types: [...] }
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const ROOT = path.resolve(path.dirname(__filename), "../..");
const SCHEMA_PATH = path.join(ROOT, "packages/db/src/schema.ts");

const content = fs.readFileSync(SCHEMA_PATH, "utf-8");
const lines = content.split("\n");

// Extract tables
const tables = [];
const tableRegex = /export\s+const\s+(\w+)\s*=\s*pgTable\(\s*["']([^"']+)["']/;
for (let i = 0; i < lines.length; i++) {
  const match = lines[i].match(tableRegex);
  if (match) {
    const varName = match[1];
    const tableName = match[2];

    // Collect columns until the closing of pgTable
    const columns = [];
    let depth = 0;
    let started = false;
    for (let j = i; j < lines.length; j++) {
      const line = lines[j];
      depth += (line.match(/{/g) || []).length;
      depth -= (line.match(/}/g) || []).length;
      if (depth > 0) started = true;

      // Match column definitions
      const colMatch = line.match(
        /^\s+(\w+)\s*:\s*(uuid|text|boolean|integer|timestamp|jsonb|varchar|serial|numeric)\(/
      );
      if (colMatch && started) {
        const colName = colMatch[1];
        const colType = colMatch[2];
        const hasDefault = line.includes(".default(");
        const isNotNull = line.includes(".notNull()");
        const isPK = line.includes(".primaryKey()");
        const hasReferences = line.includes("references:");
        columns.push({
          name: colName,
          type: colType,
          notNull: isNotNull,
          primaryKey: isPK,
          hasDefault,
          hasReferences,
        });
      }

      if (started && depth <= 0) break;
    }

    tables.push({ varName, tableName, columns, lineNumber: i + 1 });
  }
}

// Extract enums
const enums = [];
const enumRegex = /export\s+const\s+(\w+)\s*=\s*pgEnum\(\s*["']([^"']+)["']\s*,\s*\[([^\]]+)\]/;
for (let i = 0; i < lines.length; i++) {
  const match = lines[i].match(enumRegex);
  if (match) {
    const varName = match[1];
    const enumName = match[2];
    const values = match[3]
      .split(",")
      .map((v) => v.trim().replace(/["']/g, ""))
      .filter(Boolean);
    enums.push({ varName, enumName, values, lineNumber: i + 1 });
  }
}

// Extract Zod schemas
const zodSchemas = [];
const zodRegex = /export\s+const\s+(\w+Schema)\s*=\s*createInsertSchema|export\s+const\s+(\w+Schema)\s*=\s*z\./;
for (let i = 0; i < lines.length; i++) {
  if (lines[i].includes("Schema") && (lines[i].includes("createInsertSchema") || lines[i].includes("= z."))) {
    const nameMatch = lines[i].match(/export\s+const\s+(\w+)/);
    if (nameMatch) {
      zodSchemas.push({ name: nameMatch[1], lineNumber: i + 1 });
    }
  }
}

// Extract type exports
const types = [];
const typeRegex = /export\s+type\s+(\w+)\s*=/;
for (let i = 0; i < lines.length; i++) {
  const match = lines[i].match(typeRegex);
  if (match) {
    types.push({ name: match[1], lineNumber: i + 1 });
  }
}

// Extract relations
const relations = [];
const relRegex = /export\s+const\s+(\w+Relations)\s*=\s*relations\(/;
for (let i = 0; i < lines.length; i++) {
  const match = lines[i].match(relRegex);
  if (match) {
    relations.push({ name: match[1], lineNumber: i + 1 });
  }
}

const output = {
  totalLines: lines.length,
  tables: tables.map((t) => ({
    varName: t.varName,
    tableName: t.tableName,
    columnCount: t.columns.length,
    columns: t.columns,
    line: t.lineNumber,
  })),
  tableCount: tables.length,
  enums: enums.map((e) => ({
    varName: e.varName,
    enumName: e.enumName,
    values: e.values,
    line: e.lineNumber,
  })),
  enumCount: enums.length,
  zodSchemas,
  zodSchemaCount: zodSchemas.length,
  types,
  typeCount: types.length,
  relations,
  relationCount: relations.length,
};

console.log(JSON.stringify(output, null, 2));
