import { db, notifications, likes } from './packages/db/src/server';
import { desc } from 'drizzle-orm';

async function check() {
  const notifs = await db.select().from(notifications).orderBy(desc(notifications.createdAt)).limit(10);
  console.log("Recent Notifications:", JSON.stringify(notifs, null, 2));
  
  const recLikes = await db.select().from(likes).limit(10);
  console.log("Recent Likes:", JSON.stringify(recLikes, null, 2));

  process.exit(0);
}

check();
