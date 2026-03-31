import { db } from '../packages/db/src/server';
import { sql } from 'drizzle-orm';

async function fix() {
  try {
    console.log('Running ALTER TABLE posts ADD COLUMN IF NOT EXISTS image_urls jsonb DEFAULT \'[]\'::jsonb;');
    await db.execute(sql`ALTER TABLE posts ADD COLUMN IF NOT EXISTS image_urls jsonb DEFAULT '[]'::jsonb;`);
    console.log('Success!');
  } catch (err) {
    console.error('Error:', err);
  } finally {
    process.exit(0);
  }
}

fix();
