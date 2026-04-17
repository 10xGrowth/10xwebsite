'use server';

import {
  db,
  changemakerInterviews,
  interviewSections,
  interviewEntries,
  interviewMedia,
  interviewLinks,
  interviewVersions,
} from '@platform/db/server';
import { eq, inArray } from 'drizzle-orm';

export async function snapshotInterviewAction(
  interviewId: string,
  changedBy: string,
  changeNote?: string,
) {
  try {
    const [interview] = await db
      .select()
      .from(changemakerInterviews)
      .where(eq(changemakerInterviews.id, interviewId));
    if (!interview) return { success: false, error: 'Interview not found' };

    const sections = await db
      .select()
      .from(interviewSections)
      .where(eq(interviewSections.interviewId, interviewId));
    const sectionIds: string[] = sections.map((s: { id: string }) => s.id);
    const entries = sectionIds.length
      ? await db.select().from(interviewEntries).where(inArray(interviewEntries.sectionId, sectionIds))
      : [];
    const media = await db
      .select()
      .from(interviewMedia)
      .where(eq(interviewMedia.interviewId, interviewId));
    const links = await db
      .select()
      .from(interviewLinks)
      .where(eq(interviewLinks.interviewId, interviewId));

    const snapshot = {
      interview,
      sections,
      entries,
      media,
      links,
      takenAt: new Date().toISOString(),
    };

    await db.insert(interviewVersions).values({
      interviewId,
      changedBy,
      snapshot,
      changeNote: changeNote ?? null,
    });
    return { success: true };
  } catch (error) {
    console.error('Error snapshotting interview:', error);
    return { success: false, error: (error as Error).message };
  }
}
