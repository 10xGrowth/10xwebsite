'use server';

import { revalidatePath } from 'next/cache';
import { db, likes, posts, globalProfiles, comments, apps, notifications } from '@platform/db/server';
import { eq, and, desc, sql } from 'drizzle-orm';

export async function toggleLikeAction(
  postId: string, 
  userId: string, 
  userData?: { fullName: string; email: string }
) {
  try {
    const existing = await db.select()
      .from(likes)
      .where(and(eq(likes.postId, postId), eq(likes.userId, userId)))
      .limit(1);

    if (existing.length > 0) {
      await db.delete(likes).where(eq(likes.id, existing[0].id));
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

      await db.insert(likes).values({ postId, userId });

      // Trigger notification for SaSarjan ONLY
      const postWithApp = await db.select({
        postUserId: posts.userId,
        appSlug: apps.slug,
        appId: apps.id,
      })
      .from(posts)
      .innerJoin(apps, eq(posts.appId, apps.id))
      .where(eq(posts.id, postId))
      .limit(1);

      if (postWithApp.length > 0) {
        const { postUserId, appSlug, appId } = postWithApp[0];
        
        // Check if it's SaSarjan and not a self-like
        if (appSlug === 'sasarjan' && postUserId !== userId) {
          const likerName = profile.length > 0 ? profile[0].fullName : (userData?.fullName ?? 'Someone');
          
          await db.insert(notifications).values({
            userId: postUserId,
            appId: appId,
            type: "like",
            title: "New Like",
            body: `${likerName} liked your post.`,
            link: `/community`,
          });
        }
      }
    }

    revalidatePath('/community');
    return { success: true, liked: existing.length === 0 };
  } catch (error) {
    console.error('Error toggling like:', error);
    return { success: false, error: (error as Error).message };
  }
}

export async function getUserLikedPostsAction(userId: string, appId?: string) {
  try {
    const results = await db.select({
      post: posts,
      author: globalProfiles,
    })
      .from(likes)
      .innerJoin(posts, eq(likes.postId, posts.id))
      .innerJoin(globalProfiles, eq(posts.userId, globalProfiles.id))
      .where(
        appId 
          ? and(eq(likes.userId, userId), eq(posts.appId, appId))
          : eq(likes.userId, userId)
      )
      .orderBy(desc(likes.createdAt));

    const likeResults = results as any[];

    // Fetch counts for each post to ensure they are "genuine"
    const data = await Promise.all(likeResults.map(async (r) => {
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
        user: {
          fullName: r.author.fullName,
          avatarUrl: r.author.avatarUrl,
        },
        likesCount: Number(likesCount),
        commentsCount: Number(commentsCount),
        likes: [{ user_id: userId }], // Populate with current user to show filled icon in activity section
        comments: [], // Comments are handled separately in UI
      };
    }));

    return {
      success: true,
      data
    };
  } catch (error) {
    console.error('Error fetching user liked posts:', error);
    return { success: false, error: (error as Error).message };
  }
}
