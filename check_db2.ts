import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';

const queryClient = postgres(process.env.DATABASE_URL!);
const db = drizzle(queryClient);

async function run() {
  try {
    const result = await db.execute('SELECT * FROM notifications ORDER BY created_at DESC LIMIT 5');
    console.log("SUCCESS:");
    console.log(result);
  } catch(e) {
    console.log("ERROR:");
    console.log(e);
  }
  process.exit(0);
}
run();
