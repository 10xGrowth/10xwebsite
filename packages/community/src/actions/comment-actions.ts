'use server';

import { revalidatePath } from 'next/cache';
import { db, comments } from '@platform/db/server';
import { eq } from 'drizzle-orm';
import type { InsertComment } from '@platform/db';

export async function addCommentAction(commentData: InsertComment) {
  try {
    const [comment] = await db.insert(comments).values(commentData).returning();
    revalidatePath('/community');
    return { success: true, data: comment };
  } catch (error) {
    console.error('Error adding comment:', error);
    return { success: false, error: (error as Error).message };
  }
}

export async function deleteCommentAction(commentId: string) {
  try {
    await db.delete(comments).where(eq(comments.id, commentId));
    revalidatePath('/community');
    return { success: true };
  } catch (error) {
    console.error('Error deleting comment:', error);
    return { success: false, error: (error as Error).message };
  }
}
