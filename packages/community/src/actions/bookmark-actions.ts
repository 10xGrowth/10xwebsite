'use server';

import { revalidatePath } from 'next/cache';
import { db, bookmarks, posts, globalProfiles } from '@platform/db/server';
import { eq, and, desc } from 'drizzle-orm';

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

export async function getUserBookmarksAction(userId: string) {
  try {
    const results = await db.select({
      post: posts,
      author: globalProfiles,
    })
      .from(bookmarks)
      .innerJoin(posts, eq(bookmarks.postId, posts.id))
      .innerJoin(globalProfiles, eq(posts.userId, globalProfiles.id))
      .where(eq(bookmarks.userId, userId))
      .orderBy(desc(bookmarks.createdAt));

    const bookmarkResults = results as any[];

    return {
      success: true,
      data: bookmarkResults.map(r => ({
        ...r.post,
        imageUrl: r.post.imageUrl,
        imageUrls: r.post.imageUrls,
        isBookmarked: true,
        user: {
          fullName: r.author.fullName,
          avatarUrl: r.author.avatarUrl,
        },
        likes: [], // PostCard handles empty arrays
        comments: [],
      }))
    };
  } catch (error) {
    console.error('Error fetching user bookmarks:', error);
    return { success: false, error: (error as Error).message };
  }
}
