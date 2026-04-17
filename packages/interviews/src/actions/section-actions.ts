'use server';

import { revalidatePath } from 'next/cache';
import { db, interviewSections, changemakerInterviews } from '@platform/db/server';
import { eq } from 'drizzle-orm';
import type { InsertInterviewSection, UpdateInterviewSection } from '@platform/db';
import { snapshotInterviewAction } from './version-actions';

async function revalidateInterview(interviewId: string) {
  const [interview] = await db
    .select({ handle: changemakerInterviews.handle })
    .from(changemakerInterviews)
    .where(eq(changemakerInterviews.id, interviewId));
  if (interview?.handle) {
    revalidatePath(`/changemakers/${interview.handle}`);
  }
  revalidatePath('/dashboard/my-interview');
}

export async function createSectionAction(changedBy: string, data: InsertInterviewSection) {
  try {
    await snapshotInterviewAction(data.interviewId, changedBy, 'section create');
    const [section] = await db.insert(interviewSections).values(data).returning();
    await revalidateInterview(data.interviewId);
    return { success: true, data: section };
  } catch (error) {
    console.error('Error creating section:', error);
    return { success: false, error: (error as Error).message };
  }
}

export async function updateSectionAction(
  sectionId: string,
  changedBy: string,
  updates: UpdateInterviewSection,
) {
  try {
    const [existing] = await db
      .select({ interviewId: interviewSections.interviewId })
      .from(interviewSections)
      .where(eq(interviewSections.id, sectionId));
    if (!existing) return { success: false, error: 'Section not found' };
    await snapshotInterviewAction(existing.interviewId, changedBy, 'section update');

    const [section] = await db
      .update(interviewSections)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(interviewSections.id, sectionId))
      .returning();
    await revalidateInterview(existing.interviewId);
    return { success: true, data: section };
  } catch (error) {
    console.error('Error updating section:', error);
    return { success: false, error: (error as Error).message };
  }
}

export async function reorderSectionsAction(
  interviewId: string,
  changedBy: string,
  order: Array<{ id: string; position: number }>,
) {
  try {
    await snapshotInterviewAction(interviewId, changedBy, 'section reorder');
    for (const { id, position } of order) {
      await db
        .update(interviewSections)
        .set({ position, updatedAt: new Date() })
        .where(eq(interviewSections.id, id));
    }
    await revalidateInterview(interviewId);
    return { success: true };
  } catch (error) {
    console.error('Error reordering sections:', error);
    return { success: false, error: (error as Error).message };
  }
}

export async function deleteSectionAction(sectionId: string, changedBy: string) {
  try {
    const [existing] = await db
      .select({ interviewId: interviewSections.interviewId })
      .from(interviewSections)
      .where(eq(interviewSections.id, sectionId));
    if (!existing) return { success: false, error: 'Section not found' };
    await snapshotInterviewAction(existing.interviewId, changedBy, 'section delete');
    await db.delete(interviewSections).where(eq(interviewSections.id, sectionId));
    await revalidateInterview(existing.interviewId);
    return { success: true };
  } catch (error) {
    console.error('Error deleting section:', error);
    return { success: false, error: (error as Error).message };
  }
}
