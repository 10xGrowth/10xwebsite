'use server';

import { revalidatePath } from 'next/cache';
import { db, posts, CreditManager, globalProfiles, apps as appsTable } from '@platform/db/server';
import { eq } from 'drizzle-orm';
import type { InsertPost, UpdatePost } from '@platform/db';

export async function createPostAction(postData: InsertPost & { appSlug?: string }) {
  try {
    let { appId, userId, appSlug } = postData;

    // 1. Resolve appId if missing (robustness)
    if (!appId && appSlug) {
      const app = await db.query.apps.findFirst({
        where: eq(appsTable.slug, appSlug),
      });
      if (app) appId = app.id;
    }

    if (!appId) return { success: false, error: 'App context not found.' };

    // 2. Ensure user exists in global_profiles (handles sync issues)
    const profile = await db.query.globalProfiles.findFirst({
      where: eq(globalProfiles.id, userId),
    });

    if (!profile) {
      // If profile is missing, we could try to create a stub, 
      // but usually the client should have synced it.
      // However, to be safe, we'll return a clearer error.
      return { success: false, error: 'User profile not found. Please try logging out and in again.' };
    }

    // 3. Enforce billing/limits
    const billing = await CreditManager.performAction(userId, 'CREATE_POST');
    if (!billing.success) return { success: false, error: billing.reason };

    // 4. Create the post
    // Remove appSlug from postData before passing to Drizzle
    const { appSlug: _, ...rawPostData } = postData;
    const [post] = await db.insert(posts).values({
      ...rawPostData,
      appId, // Use the resolved appId
    }).returning();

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
