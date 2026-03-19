'use server';

import { revalidatePath } from 'next/cache';
import { db, shares } from '@platform/db/server';
import type { InsertShare } from '@platform/db';

export async function sharePostAction(shareData: InsertShare) {
  try {
    const [share] = await db.insert(shares).values(shareData).returning();
    revalidatePath('/community');
    return { success: true, data: share };
  } catch (error) {
    console.error('Error sharing post:', error);
    return { success: false, error: (error as Error).message };
  }
}
