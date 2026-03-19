
import { db } from "../../../packages/db/src/db";
import { profileTypes, apps } from "../../../packages/db/src/schema";
import { sql } from "drizzle-orm";

async function check() {
  try {
    console.log("--- Profile System Diagnostic ---");
    
    const appsCount = await db.execute(sql`SELECT count(*) FROM apps`);
    console.log(`Apps count: ${(appsCount.rows[0] as any).count}`);

    const typesCount = await db.execute(sql`SELECT count(*) FROM profile_types`);
    console.log(`Profile Types count: ${(typesCount.rows[0] as any).count}`);

    if ((typesCount.rows[0] as any).count === '0') {
      console.log("\n❌ DATABASE NOT SEEDED: The 'profile_types' table is empty.");
      console.log("This is the likely cause of the 'Could not resolve profile type' error.");
    }

  } catch (err: any) {
    console.error("❌ Diagnostic failed:", err.message);
  } finally {
    process.exit();
  }
}

check();
