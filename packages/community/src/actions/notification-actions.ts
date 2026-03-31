'use server';

import { revalidatePath } from 'next/cache';
import { db, notifications } from '@platform/db/server';
import { eq, desc } from 'drizzle-orm';
import { unstable_noStore as noStore } from 'next/cache';

export async function getNotificationsAction(userId: string) {
  noStore();
  try {
    const data = await db.select()
      .from(notifications)
      .where(eq(notifications.userId, userId))
      .orderBy(desc(notifications.createdAt))
      .limit(30);

    return { success: true, data };
  } catch (error) {
    console.error('Error fetching notifications:', error);
    return { success: false, error: (error as Error).message };
  }
}

export async function markNotificationsReadAction(userId: string) {
  try {
    await db.update(notifications)
      .set({ isRead: true })
      .where(eq(notifications.userId, userId));

    revalidatePath('/community');
    return { success: true };
  } catch (error) {
    console.error('Error marking notifications read:', error);
    return { success: false, error: (error as Error).message };
  }
}
