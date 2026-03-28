'use server';

import { revalidatePath } from 'next/cache';
import { db, comments, posts, globalProfiles, CreditManager } from '@platform/db/server';
import { eq, desc } from 'drizzle-orm';
import type { InsertComment } from '@platform/db';

export async function addCommentAction(commentData: InsertComment) {
  try {
    // 1. Enforce billing/limits (Daily comment limit)
    const billing = await CreditManager.performAction(commentData.userId, 'CREATE_COMMENT');
    if (!billing.success) return { success: false, error: billing.reason };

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
        likesCount: 0, // Simplified for activity view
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
