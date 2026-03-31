'use server';

import { revalidatePath } from 'next/cache';
import { db, posts, CreditManager } from '@platform/db/server';
import { eq } from 'drizzle-orm';
import type { InsertPost, UpdatePost } from '@platform/db';

export async function createPostAction(postData: InsertPost) {
  try {
    // 1. Enforce billing/limits
    const billing = await CreditManager.performAction(postData.userId, 'CREATE_POST');
    if (!billing.success) return { success: false, error: billing.reason };

    const [post] = await db.insert(posts).values(postData).returning();
    revalidatePath('/community');
    return { success: true, data: post };

  } catch (error) {
    console.error('Error creating post:', error);
    return { success: false, error: (error as Error).message };
  }
}

export async function updatePostAction(postId: string, updates: UpdatePost) {
  try {
    const [post] = await db.update(posts).set(updates).where(eq(posts.id, postId)).returning();
    revalidatePath('/community');
    return { success: true, data: post };
  } catch (error) {
    console.error('Error updating post:', error);
    return { success: false, error: (error as Error).message };
  }
}

export async function deletePostAction(postId: string) {
  try {
    await db.delete(posts).where(eq(posts.id, postId));
    revalidatePath('/community');
    revalidatePath('/dashboard');
    revalidatePath('/dashboard/my-posts');
    return { success: true };
  } catch (error) {
    console.error('Error deleting post:', error);
    return { success: false, error: (error as Error).message || 'Failed to delete post' };
  }
}
