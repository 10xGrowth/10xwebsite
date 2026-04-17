'use server';

import { revalidatePath } from 'next/cache';
import {
  db,
  interviewEntries,
  interviewSections,
  changemakerInterviews,
} from '@platform/db/server';
import { eq } from 'drizzle-orm';
import type { InsertInterviewEntry, UpdateInterviewEntry } from '@platform/db';
import { snapshotInterviewAction } from './version-actions';

async function interviewIdForSection(sectionId: string): Promise<string | null> {
  const [row] = await db
    .select({ interviewId: interviewSections.interviewId })
    .from(interviewSections)
    .where(eq(interviewSections.id, sectionId));
  return row?.interviewId ?? null;
}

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

export async function createEntryAction(changedBy: string, data: InsertInterviewEntry) {
  try {
    const interviewId = await interviewIdForSection(data.sectionId);
    if (!interviewId) return { success: false, error: 'Section not found' };
    await snapshotInterviewAction(interviewId, changedBy, 'entry create');

    const [entry] = await db.insert(interviewEntries).values(data).returning();
    await revalidateInterview(interviewId);
    return { success: true, data: entry };
  } catch (error) {
    console.error('Error creating entry:', error);
    return { success: false, error: (error as Error).message };
  }
}

export async function updateEntryAction(
  entryId: string,
  changedBy: string,
  updates: UpdateInterviewEntry,
) {
  try {
    const [existing] = await db
      .select({ sectionId: interviewEntries.sectionId })
      .from(interviewEntries)
      .where(eq(interviewEntries.id, entryId));
    if (!existing) return { success: false, error: 'Entry not found' };
    const interviewId = await interviewIdForSection(existing.sectionId);
    if (!interviewId) return { success: false, error: 'Parent interview not found' };
    await snapshotInterviewAction(interviewId, changedBy, 'entry update');

    const [entry] = await db
      .update(interviewEntries)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(interviewEntries.id, entryId))
      .returning();
    await revalidateInterview(interviewId);
    return { success: true, data: entry };
  } catch (error) {
    console.error('Error updating entry:', error);
    return { success: false, error: (error as Error).message };
  }
}

export async function reorderEntriesAction(
  sectionId: string,
  changedBy: string,
  order: Array<{ id: string; position: number }>,
) {
  try {
    const interviewId = await interviewIdForSection(sectionId);
    if (!interviewId) return { success: false, error: 'Section not found' };
    await snapshotInterviewAction(interviewId, changedBy, 'entry reorder');
    for (const { id, position } of order) {
      await db
        .update(interviewEntries)
        .set({ position, updatedAt: new Date() })
        .where(eq(interviewEntries.id, id));
    }
    await revalidateInterview(interviewId);
    return { success: true };
  } catch (error) {
    console.error('Error reordering entries:', error);
    return { success: false, error: (error as Error).message };
  }
}

export async function deleteEntryAction(entryId: string, changedBy: string) {
  try {
    const [existing] = await db
      .select({ sectionId: interviewEntries.sectionId })
      .from(interviewEntries)
      .where(eq(interviewEntries.id, entryId));
    if (!existing) return { success: false, error: 'Entry not found' };
    const interviewId = await interviewIdForSection(existing.sectionId);
    if (!interviewId) return { success: false, error: 'Parent interview not found' };
    await snapshotInterviewAction(interviewId, changedBy, 'entry delete');
    await db.delete(interviewEntries).where(eq(interviewEntries.id, entryId));
    await revalidateInterview(interviewId);
    return { success: true };
  } catch (error) {
    console.error('Error deleting entry:', error);
    return { success: false, error: (error as Error).message };
  }
}
