'use server';

import { revalidatePath } from 'next/cache';
import {
  db,
  changemakerInterviews,
  interviewSections,
  globalProfiles,
} from '@platform/db/server';
import { eq } from 'drizzle-orm';
import type {
  InsertChangemakerInterview,
  UpdateChangemakerInterview,
} from '@platform/db';
import { DEFAULT_SECTIONS } from '../lib/section-kinds';
import { snapshotInterviewAction } from './version-actions';

export async function createInterviewAction(data: InsertChangemakerInterview) {
  try {
    const [interview] = await db.insert(changemakerInterviews).values(data).returning();

    // Seed default sections for a new interview.
    await db.insert(interviewSections).values(
      DEFAULT_SECTIONS.map((s) => ({
        interviewId: interview.id,
        kind: s.kind,
        title: s.title,
        description: s.description,
        position: s.position,
      })),
    );

    revalidatePath('/changemakers');
    revalidatePath(`/changemakers/${interview.handle}`);
    return { success: true, data: interview };
  } catch (error) {
    console.error('Error creating interview:', error);
    return { success: false, error: (error as Error).message };
  }
}

export async function updateInterviewAction(
  interviewId: string,
  changedBy: string,
  updates: UpdateChangemakerInterview,
) {
  try {
    await snapshotInterviewAction(interviewId, changedBy, 'header update');
    const [interview] = await db
      .update(changemakerInterviews)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(changemakerInterviews.id, interviewId))
      .returning();
    revalidatePath('/changemakers');
    revalidatePath(`/changemakers/${interview.handle}`);
    revalidatePath('/dashboard/my-interview');
    return { success: true, data: interview };
  } catch (error) {
    console.error('Error updating interview:', error);
    return { success: false, error: (error as Error).message };
  }
}

export async function publishInterviewAction(interviewId: string, changedBy: string) {
  try {
    await snapshotInterviewAction(interviewId, changedBy, 'publish');
    const [interview] = await db
      .update(changemakerInterviews)
      .set({ visibility: 'public', publishedAt: new Date(), updatedAt: new Date() })
      .where(eq(changemakerInterviews.id, interviewId))
      .returning();
    revalidatePath('/changemakers');
    revalidatePath(`/changemakers/${interview.handle}`);
    return { success: true, data: interview };
  } catch (error) {
    console.error('Error publishing interview:', error);
    return { success: false, error: (error as Error).message };
  }
}

export async function unpublishInterviewAction(interviewId: string, changedBy: string) {
  try {
    await snapshotInterviewAction(interviewId, changedBy, 'unpublish');
    const [interview] = await db
      .update(changemakerInterviews)
      .set({ visibility: 'draft', updatedAt: new Date() })
      .where(eq(changemakerInterviews.id, interviewId))
      .returning();
    revalidatePath('/changemakers');
    revalidatePath(`/changemakers/${interview.handle}`);
    return { success: true, data: interview };
  } catch (error) {
    console.error('Error unpublishing interview:', error);
    return { success: false, error: (error as Error).message };
  }
}

// Admin-only. Caller must verify the actor is an admin before invoking.
export async function toggleFeaturedAction(
  interviewId: string,
  actorUserId: string,
  isFeatured: boolean,
) {
  try {
    const [actor] = await db
      .select({ isAdmin: globalProfiles.isAdmin })
      .from(globalProfiles)
      .where(eq(globalProfiles.id, actorUserId));
    if (!actor?.isAdmin) {
      return { success: false, error: 'Not authorized' };
    }
    const [interview] = await db
      .update(changemakerInterviews)
      .set({ isFeatured, updatedAt: new Date() })
      .where(eq(changemakerInterviews.id, interviewId))
      .returning();
    revalidatePath('/changemakers');
    return { success: true, data: interview };
  } catch (error) {
    console.error('Error toggling featured:', error);
    return { success: false, error: (error as Error).message };
  }
}
