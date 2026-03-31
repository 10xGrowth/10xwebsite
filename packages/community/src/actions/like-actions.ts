'use server';

import { revalidatePath } from 'next/cache';
import { db, likes, notifications, posts, globalProfiles } from '@platform/db/server';
import { eq, and, desc } from 'drizzle-orm';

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
      
      const post = await db.select({ userId: posts.userId }).from(posts).where(eq(posts.id, postId)).limit(1);
      const actor = await db.select({ full_name: globalProfiles.fullName }).from(globalProfiles).where(eq(globalProfiles.id, userId)).limit(1);
      
      if (post.length > 0 && actor.length > 0) {
        await db.insert(notifications).values({
          userId: post[0].userId,
          actorId: userId,
          type: 'like',
          message: `${actor[0].full_name || 'Someone'} liked your post.`,
          entityId: postId,
        });
      }
    }

    revalidatePath('/community');
    return { success: true, liked: existing.length === 0 };
  } catch (error) {
    console.error('Error toggling like:', error);
    return { success: false, error: (error as Error).message };
  }
}

export async function getUserLikedPostsAction(userId: string) {
  try {
    const results = await db.select({
      post: posts,
      author: globalProfiles,
    })
      .from(likes)
      .innerJoin(posts, eq(likes.postId, posts.id))
      .innerJoin(globalProfiles, eq(posts.userId, globalProfiles.id))
      .where(eq(likes.userId, userId))
      .orderBy(desc(likes.createdAt));

    const likeResults = results as any[];

    return {
      success: true,
      data: likeResults.map(r => ({
        ...r.post,
        imageUrl: r.post.imageUrl,
        imageUrls: r.post.imageUrls,
        user: {
          fullName: r.author.fullName,
          avatarUrl: r.author.avatarUrl,
        },
        likes: [], // PostCard handles empty arrays
        comments: [],
      }))
    };
  } catch (error) {
    console.error('Error fetching user liked posts:', error);
    return { success: false, error: (error as Error).message };
  }
}
