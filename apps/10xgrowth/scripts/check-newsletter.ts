
import { db } from "../../../packages/db/src/db";
import { subscribers } from "../../../packages/db/src/schema";
import { sql } from "drizzle-orm";

async function check() {
  try {
    console.log("--- 10xGrowth Newsletter Diagnostic ---");
    console.log("Checking database connection...");
    
    // Test simple query
    const result = await db.execute(sql`SELECT 1 as connected`);
    console.log("✅ Database connection successful.");

    console.log("Checking 'subscribers' table...");
    try {
      const countResult = await db.execute(sql`SELECT count(*) FROM subscribers`);
      const count = (countResult.rows[0] as any).count;
      console.log(`✅ 'subscribers' table exists. Current count: ${count}`);
    } catch (tableErr: any) {
      console.error("❌ 'subscribers' table check failed.");
      console.error("Error details:", tableErr.message);
      console.log("\nTIP: Run 'pnpm db:push' to ensure your schema is synced to the database.");
    }

  } catch (err: any) {
    console.error("❌ Database diagnostic failed.");
    console.error("Error details:", err.message);
    
    if (err.message.includes("ENOTFOUND")) {
      console.log("\nTIP: The database host could not be resolved. Check your DATABASE_URL in .env.local.");
    } else if (err.message.includes("password authentication failed")) {
      console.log("\nTIP: Database password is incorrect. Check your DATABASE_URL in .env.local.");
    }
  } finally {
    process.exit();
  }
}

check();
