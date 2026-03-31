import { createRequire } from "module";
const require = createRequire(import.meta.url);
const { Client } = require("../packages/db/node_modules/pg");

const DATABASE_URL = process.env.DATABASE_URL;
if (!DATABASE_URL) {
  console.error("DATABASE_URL is required");
  process.exit(1);
}

const sql = `
-- ============================================
-- RLS Policies for Response + Journey System
-- ============================================

-- 1. post_responses
ALTER TABLE post_responses ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Anyone can submit a response" ON post_responses;
CREATE POLICY "Anyone can submit a response" ON post_responses
  FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Users can read own responses" ON post_responses;
CREATE POLICY "Users can read own responses" ON post_responses
  FOR SELECT USING (
    user_id = auth.uid()
    OR email = (SELECT email FROM global_profiles WHERE id = auth.uid())
  );

DROP POLICY IF EXISTS "Post creators can read responses" ON post_responses;
CREATE POLICY "Post creators can read responses" ON post_responses
  FOR SELECT USING (
    post_id IN (SELECT id FROM posts WHERE user_id = auth.uid())
  );

DROP POLICY IF EXISTS "Admins can read all responses" ON post_responses;
CREATE POLICY "Admins can read all responses" ON post_responses
  FOR SELECT USING (
    (SELECT is_admin FROM global_profiles WHERE id = auth.uid()) = true
  );

DROP POLICY IF EXISTS "Creators and admins can update responses" ON post_responses;
CREATE POLICY "Creators and admins can update responses" ON post_responses
  FOR UPDATE USING (
    post_id IN (SELECT id FROM posts WHERE user_id = auth.uid())
    OR (SELECT is_admin FROM global_profiles WHERE id = auth.uid()) = true
  );

DROP POLICY IF EXISTS "Creators and admins can delete responses" ON post_responses;
CREATE POLICY "Creators and admins can delete responses" ON post_responses
  FOR DELETE USING (
    post_id IN (SELECT id FROM posts WHERE user_id = auth.uid())
    OR (SELECT is_admin FROM global_profiles WHERE id = auth.uid()) = true
  );

-- 2. post_journeys
ALTER TABLE post_journeys ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can read own journeys" ON post_journeys;
CREATE POLICY "Users can read own journeys" ON post_journeys
  FOR SELECT USING (user_id = auth.uid());

DROP POLICY IF EXISTS "Admins can read all journeys" ON post_journeys;
CREATE POLICY "Admins can read all journeys" ON post_journeys
  FOR SELECT USING (
    (SELECT is_admin FROM global_profiles WHERE id = auth.uid()) = true
  );

DROP POLICY IF EXISTS "Users can create own journeys" ON post_journeys;
CREATE POLICY "Users can create own journeys" ON post_journeys
  FOR INSERT WITH CHECK (user_id = auth.uid());

DROP POLICY IF EXISTS "Users can update own journeys" ON post_journeys;
CREATE POLICY "Users can update own journeys" ON post_journeys
  FOR UPDATE USING (user_id = auth.uid());

-- 3. journey_updates
ALTER TABLE journey_updates ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can read own journey updates" ON journey_updates;
CREATE POLICY "Users can read own journey updates" ON journey_updates
  FOR SELECT USING (
    journey_id IN (SELECT id FROM post_journeys WHERE user_id = auth.uid())
  );

DROP POLICY IF EXISTS "Admins can read all journey updates" ON journey_updates;
CREATE POLICY "Admins can read all journey updates" ON journey_updates
  FOR SELECT USING (
    (SELECT is_admin FROM global_profiles WHERE id = auth.uid()) = true
  );

DROP POLICY IF EXISTS "Users can create own journey updates" ON journey_updates;
CREATE POLICY "Users can create own journey updates" ON journey_updates
  FOR INSERT WITH CHECK (
    journey_id IN (SELECT id FROM post_journeys WHERE user_id = auth.uid())
  );

-- 4. notifications
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can read own notifications" ON notifications;
CREATE POLICY "Users can read own notifications" ON notifications
  FOR SELECT USING (user_id = auth.uid());

DROP POLICY IF EXISTS "Users can update own notifications" ON notifications;
CREATE POLICY "Users can update own notifications" ON notifications
  FOR UPDATE USING (user_id = auth.uid());

DROP POLICY IF EXISTS "Users can delete own notifications" ON notifications;
CREATE POLICY "Users can delete own notifications" ON notifications
  FOR DELETE USING (user_id = auth.uid());
`;

async function main() {
  const client = new Client({ connectionString: DATABASE_URL });
  try {
    await client.connect();
    console.log("Connected to database. Applying RLS policies...\n");
    await client.query(sql);
    console.log("RLS policies applied successfully!");

    const res = await client.query(`
      SELECT tablename, policyname
      FROM pg_policies
      WHERE tablename IN ('post_responses', 'post_journeys', 'journey_updates', 'notifications')
      ORDER BY tablename, policyname
    `);
    console.log("\nActive policies:");
    for (const row of res.rows) {
      console.log("  " + row.tablename + ": " + row.policyname);
    }
  } catch (err) {
    console.error("Error:", err.message);
    process.exit(1);
  } finally {
    await client.end();
  }
}

main();
