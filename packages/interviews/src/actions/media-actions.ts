'use server';

import { revalidatePath } from 'next/cache';
import {
  db,
  interviewMedia,
  interviewLinks,
  changemakerInterviews,
} from '@platform/db/server';
import { eq } from 'drizzle-orm';
import type { InsertInterviewMedia, InsertInterviewLink } from '@platform/db';

async function revalidateByInterviewId(interviewId: string | null | undefined) {
  if (!interviewId) return;
  const [interview] = await db
    .select({ handle: changemakerInterviews.handle })
    .from(changemakerInterviews)
    .where(eq(changemakerInterviews.id, interviewId));
  if (interview?.handle) {
    revalidatePath(`/changemakers/${interview.handle}`);
  }
  revalidatePath('/dashboard/my-interview');
}

export async function createMediaAction(data: InsertInterviewMedia) {
  try {
    const [media] = await db.insert(interviewMedia).values(data).returning();
    await revalidateByInterviewId(data.interviewId ?? null);
    return { success: true, data: media };
  } catch (error) {
    console.error('Error creating media:', error);
    return { success: false, error: (error as Error).message };
  }
}

export async function deleteMediaAction(mediaId: string) {
  try {
    const [existing] = await db
      .select({ interviewId: interviewMedia.interviewId })
      .from(interviewMedia)
      .where(eq(interviewMedia.id, mediaId));
    await db.delete(interviewMedia).where(eq(interviewMedia.id, mediaId));
    await revalidateByInterviewId(existing?.interviewId ?? null);
    return { success: true };
  } catch (error) {
    console.error('Error deleting media:', error);
    return { success: false, error: (error as Error).message };
  }
}

export async function createLinkAction(data: InsertInterviewLink) {
  try {
    const [link] = await db.insert(interviewLinks).values(data).returning();
    await revalidateByInterviewId(data.interviewId ?? null);
    return { success: true, data: link };
  } catch (error) {
    console.error('Error creating link:', error);
    return { success: false, error: (error as Error).message };
  }
}

export async function deleteLinkAction(linkId: string) {
  try {
    const [existing] = await db
      .select({ interviewId: interviewLinks.interviewId })
      .from(interviewLinks)
      .where(eq(interviewLinks.id, linkId));
    await db.delete(interviewLinks).where(eq(interviewLinks.id, linkId));
    await revalidateByInterviewId(existing?.interviewId ?? null);
    return { success: true };
  } catch (error) {
    console.error('Error deleting link:', error);
    return { success: false, error: (error as Error).message };
  }
}
