'use server';

import { revalidatePath } from 'next/cache';
import { db, CreditManager, notifications } from '@platform/db/server';
import { comments, posts, globalProfiles } from '@platform/db';
import { eq, desc, sql } from 'drizzle-orm';
import type { InsertComment } from '@platform/db';

export async function addCommentAction(commentData: InsertComment) {
  try {
    const billing = await CreditManager.performAction(commentData.userId, 'CREATE_COMMENT');
    if (!billing.success) return { success: false, error: billing.reason };

    // Prevent Next.js from aggressively tree-shaking Drizzle schema dependencies
    void posts;
    void globalProfiles;

    await db.insert(comments).values(commentData);

    await db.update(posts)
      .set({ commentsCount: sql`${posts.commentsCount} + 1` })
      .where(eq(posts.id, commentData.postId));

    const post = await db.select({ userId: posts.userId }).from(posts).where(eq(posts.id, commentData.postId)).limit(1);
    const actor = await db.select({ full_name: globalProfiles.fullName }).from(globalProfiles).where(eq(globalProfiles.id, commentData.userId)).limit(1);
    
    if (post.length > 0 && actor.length > 0) {
      await db.insert(notifications).values({
        userId: post[0].userId,
        actorId: commentData.userId,
        type: 'comment',
        message: `${actor[0].full_name || 'Someone'} commented on your post.`,
        entityId: commentData.postId,
      });
    }

    revalidatePath('/community');
    return { success: true };

  } catch (error) {
    console.error('Error adding comment:', error);
    return { success: false, error: error instanceof Error ? error.stack || error.message : String(error) };
  }
}

export async function deleteCommentAction(commentId: string) {
  try {
    void posts;
    void globalProfiles;

    const [deleted] = await db.delete(comments).where(eq(comments.id, commentId)).returning({ postId: comments.postId });
    
    if (deleted?.postId) {
      await db.update(posts)
        .set({ commentsCount: sql`GREATEST(${posts.commentsCount} - 1, 0)` })
        .where(eq(posts.id, deleted.postId));
    }

    revalidatePath('/community');
    return { success: true };
  } catch (error) {
    console.error('Error deleting comment:', error);
    return { success: false, error: (error as Error).message };
  }
}

export async function getUserCommentsAction(userId: string) {
  try {
    const results = await db.select({
      post: posts,
      author: globalProfiles,
      comment: comments,
    })
      .from(comments)
      .innerJoin(posts, eq(comments.postId, posts.id))
      .innerJoin(globalProfiles, eq(posts.userId, globalProfiles.id))
      .where(eq(comments.userId, userId))
      .orderBy(desc(comments.createdAt));

    const commentResults = results as any[];

    return {
      success: true,
      data: commentResults.map(r => ({
        ...r.post,
        imageUrl: r.post.imageUrl,
        imageUrls: r.post.imageUrls,
        user: {
          fullName: r.author.fullName,
          avatarUrl: r.author.avatarUrl,
        },
        userComment: {
          text: r.comment.commentText,
          createdAt: r.comment.createdAt,
        },
        likesCount: 0, 
        commentsCount: 0,
        likes: [],
        comments: [],
      }))
    };
  } catch (error) {
    console.error('Error fetching user comments:', error);
    return { success: false, error: (error as Error).message };
  }
}
