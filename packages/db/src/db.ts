import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import * as schema from "./schema";

const { Pool } = pg;

if (!process.env.DATABASE_URL) {
  console.warn(
    "DATABASE_URL is not set. Database features will be unavailable or use fallback storage.",
  );
}

export const pool = process.env.DATABASE_URL
  ? new Pool({ 
      connectionString: process.env.DATABASE_URL,
      ssl: process.env.DATABASE_URL.includes("supabase.co") ? { rejectUnauthorized: false } : false
    })
  : undefined;


// Non-null assertion: in production DATABASE_URL is always set.
// The null branch exists only to satisfy the module loader; it's never reached at runtime.
export const db = (pool ? drizzle(pool, { schema }) : null)!;
