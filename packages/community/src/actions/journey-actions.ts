'use server';

import { revalidatePath } from 'next/cache';
import { db, posts, postJourneys, journeyUpdates, notifications } from '@platform/db/server';
import { eq, and, sql } from 'drizzle-orm';

export async function convertToJourneyAction(postId: string, userId: string) {
  try {
    // Verify the post belongs to the user
    const [post] = await db.select().from(posts).where(and(eq(posts.id, postId), eq(posts.userId, userId))).limit(1);
    if (!post) return { success: false, error: 'Post not found or not owned by you' };
    if (post.isJourney) return { success: false, error: 'Post is already a journey' };

    // Set isJourney flag on the post
    await db.update(posts).set({ isJourney: true }).where(eq(posts.id, postId));

    // Create journey record
    const [journey] = await db.insert(postJourneys).values({
      postId,
      userId,
      stage: 'draft',
    }).returning();

    // Create initial journey update
    await db.insert(journeyUpdates).values({
      journeyId: journey.id,
      stage: 'draft',
      note: 'Journey started',
    });

    revalidatePath('/dashboard');
    revalidatePath('/dashboard/my-posts');
    revalidatePath('/dashboard/my-journeys');
    return { success: true, data: journey };
  } catch (error) {
    console.error('Error converting to journey:', error);
    return { success: false, error: (error as Error).message };
  }
}

export async function updateJourneyStageAction(
  journeyId: string,
  stage: string,
  note?: string
) {
  try {
    const [journey] = await db
      .update(postJourneys)
      .set({ stage, updatedAt: new Date() })
      .where(eq(postJourneys.id, journeyId))
      .returning();

    if (!journey) return { success: false, error: 'Journey not found' };

    // Record the stage change
    await db.insert(journeyUpdates).values({
      journeyId,
      stage,
      note: note || `Stage changed to ${stage}`,
    });

    // Notify the journey owner
    await db.insert(notifications).values({
      userId: journey.userId,
      appId: (await db.select({ appId: posts.appId }).from(posts).where(eq(posts.id, journey.postId)).limit(1))[0]?.appId ?? '',
      type: 'journey_stage_change',
      title: `Journey moved to ${stage.replace('_', ' ')}`,
      link: `/dashboard/my-journeys`,
    });

    revalidatePath('/dashboard');
    revalidatePath('/dashboard/my-journeys');
    return { success: true, data: journey };
  } catch (error) {
    console.error('Error updating journey stage:', error);
    return { success: false, error: (error as Error).message };
  }
}

export async function addJourneyUpdateAction(journeyId: string, note: string) {
  try {
    // Get current stage
    const [journey] = await db
      .select({ stage: postJourneys.stage })
      .from(postJourneys)
      .where(eq(postJourneys.id, journeyId))
      .limit(1);

    if (!journey) return { success: false, error: 'Journey not found' };

    const [update] = await db.insert(journeyUpdates).values({
      journeyId,
      stage: journey.stage,
      note,
    }).returning();

    revalidatePath('/dashboard/my-journeys');
    return { success: true, data: update };
  } catch (error) {
    console.error('Error adding journey update:', error);
    return { success: false, error: (error as Error).message };
  }
}
