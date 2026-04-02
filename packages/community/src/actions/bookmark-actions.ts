'use server';

import { revalidatePath } from 'next/cache';
import { db, bookmarks, posts, globalProfiles, likes, comments } from '@platform/db/server';
import { eq, and, desc, sql } from 'drizzle-orm';

export async function toggleBookmarkAction(
  postId: string, 
  userId: string, 
  userData?: { fullName: string; email: string }
) {
  try {
    const existing = await db.select()
      .from(bookmarks)
      .where(and(eq(bookmarks.postId, postId), eq(bookmarks.userId, userId)))
      .limit(1);

    if (existing.length > 0) {
      await db.delete(bookmarks).where(eq(bookmarks.id, existing[0].id));
    } else {
      // Ensure global profile exists (self-healing for missed syncs)
      const profile = await db.select()
        .from(globalProfiles)
        .where(eq(globalProfiles.id, userId))
        .limit(1);

      if (profile.length === 0) {
        if (!userData) {
          throw new Error('User profile not found. Please complete your profile setup.');
        }

        // Auto-create minimal global profile to resolve foreign key constraint
        await db.insert(globalProfiles).values({
          id: userId,
          fullName: userData.fullName,
          email: userData.email,
        });
      }

      await db.insert(bookmarks).values({ postId, userId });
    }

    revalidatePath('/community');
    return { success: true, bookmarked: existing.length === 0 };
  } catch (error) {
    console.error('Error toggling bookmark:', error);
    return { success: false, error: (error as Error).message };
  }
}

export async function getUserBookmarksAction(userId: string, appId?: string) {
  try {
    const results = await db.select({
      post: posts,
      author: globalProfiles,
    })
      .from(bookmarks)
      .innerJoin(posts, eq(bookmarks.postId, posts.id))
      .innerJoin(globalProfiles, eq(posts.userId, globalProfiles.id))
      .where(
        appId 
          ? and(eq(bookmarks.userId, userId), eq(posts.appId, appId))
          : eq(bookmarks.userId, userId)
      )
      .orderBy(desc(bookmarks.createdAt));

    const bookmarkResults = results as any[];

    // Fetch counts for each post to ensure they are "genuine"
    const data = await Promise.all(bookmarkResults.map(async (r) => {
      const [{ count: likesCount }] = await db
        .select({ count: sql<number>`count(*)` })
        .from(likes)
        .where(eq(likes.postId, r.post.id));
      
      const [{ count: commentsCount }] = await db
        .select({ count: sql<number>`count(*)` })
        .from(comments)
        .where(eq(comments.postId, r.post.id));

      return {
        ...r.post,
        imageUrl: r.post.imageUrl,
        imageUrls: r.post.imageUrls,
        isBookmarked: true,
        user: {
          fullName: r.author.fullName,
          avatarUrl: r.author.avatarUrl,
        },
        likesCount: Number(likesCount),
        commentsCount: Number(commentsCount),
        likes: [], // PostCard handles empty arrays
        comments: [],
      };
    }));

    return {
      success: true,
      data
    };
  } catch (error) {
    console.error('Error fetching user bookmarks:', error);
    return { success: false, error: (error as Error).message };
  }
}
