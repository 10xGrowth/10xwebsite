'use server';

import { revalidatePath } from 'next/cache';
import { db, bookmarks } from '@platform/db/server';
import { eq, and } from 'drizzle-orm';

export async function toggleBookmarkAction(postId: string, userId: string) {
  try {
    const existing = await db.select()
      .from(bookmarks)
      .where(and(eq(bookmarks.postId, postId), eq(bookmarks.userId, userId)))
      .limit(1);

    if (existing.length > 0) {
      await db.delete(bookmarks).where(eq(bookmarks.id, existing[0].id));
    } else {
      await db.insert(bookmarks).values({ postId, userId });
    }

    revalidatePath('/community');
    return { success: true, bookmarked: existing.length === 0 };
  } catch (error) {
    console.error('Error toggling bookmark:', error);
    return { success: false, error: (error as Error).message };
  }
}
