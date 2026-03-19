'use server';

import { revalidatePath } from 'next/cache';
import { db, likes } from '@platform/db/server';
import { eq, and } from 'drizzle-orm';

export async function toggleLikeAction(postId: string, userId: string) {
  try {
    const existing = await db.select()
      .from(likes)
      .where(and(eq(likes.postId, postId), eq(likes.userId, userId)))
      .limit(1);

    if (existing.length > 0) {
      await db.delete(likes).where(eq(likes.id, existing[0].id));
    } else {
      await db.insert(likes).values({ postId, userId });
    }

    revalidatePath('/community');
    return { success: true, liked: existing.length === 0 };
  } catch (error) {
    console.error('Error toggling like:', error);
    return { success: false, error: (error as Error).message };
  }
}
