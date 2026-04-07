'use server';

import { db, notifications, apps } from '@platform/db/server';
import { eq, and, desc, sql } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';

export async function getUnreadNotificationsCountAction(userId: string, appSlug: string) {
  try {
    const [{ count }] = await db
      .select({ count: sql<number>`count(*)` })
      .from(notifications)
      .innerJoin(apps, eq(notifications.appId, apps.id))
      .where(and(eq(notifications.userId, userId), eq(apps.slug, appSlug), eq(notifications.isRead, false)));
    
    return { success: true, count: Number(count) };
  } catch (error) {
    console.error('Error fetching unread notifications count:', error);
    return { success: false, error: (error as Error).message };
  }
}

export async function getNotificationsAction(userId: string, appSlug: string, limit = 10) {
  try {
    const results = await db.select({
        id: notifications.id,
        type: notifications.type,
        title: notifications.title,
        body: notifications.body,
        link: notifications.link,
        isRead: notifications.isRead,
        createdAt: notifications.createdAt,
      })
      .from(notifications)
      .innerJoin(apps, eq(notifications.appId, apps.id))
      .where(and(eq(notifications.userId, userId), eq(apps.slug, appSlug)))
      .orderBy(desc(notifications.createdAt))
      .limit(limit);
    
    return { success: true, data: results };
  } catch (error) {
    console.error('Error fetching notifications:', error);
    return { success: false, error: (error as Error).message };
  }
}

export async function markNotificationsAsReadAction(userId: string, appSlug: string) {
  try {
    // Find the app ID first
    const app = await db.select({ id: apps.id }).from(apps).where(eq(apps.slug, appSlug)).limit(1);
    if (!app.length) return { success: false, error: 'App not found' };

    await db.update(notifications)
      .set({ isRead: true })
      .where(and(eq(notifications.userId, userId), eq(notifications.appId, app[0].id), eq(notifications.isRead, false)));
      
    return { success: true };
  } catch (error) {
    console.error('Error marking notifications as read:', error);
    return { success: false, error: (error as Error).message };
  }
}
