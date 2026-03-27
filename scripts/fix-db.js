require('dotenv').config({ path: 'apps/10xgrowth/.env.local' });
const { postgres } = require('postgres');
const { drizzle } = require('drizzle-orm/postgres-js');

async function fix() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    console.error('DATABASE_URL is not set');
    return;
  }

  const sql = postgres(connectionString);
  
  try {
    console.log('Running ALTER TABLE posts ADD COLUMN IF NOT EXISTS image_urls jsonb DEFAULT \'[]\'::jsonb;');
    await sql`ALTER TABLE posts ADD COLUMN IF NOT EXISTS image_urls jsonb DEFAULT '[]'::jsonb;`;
    console.log('Success!');
  } catch (err) {
    console.error('Error:', err);
  } finally {
    await sql.end();
  }
}

fix();
