'use server';

import { revalidatePath } from 'next/cache';
import { db, CreditManager } from '@platform/db/server';
<<<<<<< HEAD
import { comments, posts, globalProfiles } from '@platform/db';
=======
import { comments, posts, globalProfiles, apps, notifications } from '@platform/db';
>>>>>>> pre-main
import { eq, desc, sql, and } from 'drizzle-orm';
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

    // Trigger notification for SaSarjan ONLY
    const postWithApp = await db.select({
      postUserId: posts.userId,
      appSlug: apps.slug,
      appId: apps.id,
    })
    .from(posts)
    .innerJoin(apps, eq(posts.appId, apps.id))
    .where(eq(posts.id, commentData.postId))
    .limit(1);

    if (postWithApp.length > 0) {
      const { postUserId, appSlug, appId } = postWithApp[0];
      
      // Check if it's SaSarjan and not a self-comment
      if (appSlug === 'sasarjan' && postUserId !== commentData.userId) {
        const profile = await db.select({ fullName: globalProfiles.fullName })
          .from(globalProfiles)
          .where(eq(globalProfiles.id, commentData.userId))
          .limit(1);
          
        const commenterName = profile.length > 0 ? profile[0].fullName : 'Someone';
        
        await db.insert(notifications).values({
          userId: postUserId,
          appId: appId,
          type: "comment",
          title: "New Comment",
          body: `${commenterName} commented on your post.`,
          link: `/community`,
        });
      }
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

export async function getUserCommentsAction(userId: string, appId?: string) {
  try {
    const results = await db.select({
      post: posts,
      author: globalProfiles,
      comment: comments,
    })
      .from(comments)
      .innerJoin(posts, eq(comments.postId, posts.id))
      .innerJoin(globalProfiles, eq(posts.userId, globalProfiles.id))
      .where(
        appId 
          ? and(eq(comments.userId, userId), eq(posts.appId, appId))
          : eq(comments.userId, userId)
      )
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
