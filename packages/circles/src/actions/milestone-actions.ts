'use server';

import { revalidatePath } from 'next/cache';
import { db, circleMilestones } from '@platform/db/server';
import { eq } from 'drizzle-orm';
import type { InsertCircleMilestone, UpdateCircleMilestone } from '@platform/db';

export async function createMilestoneAction(data: InsertCircleMilestone) {
  try {
    const [milestone] = await db.insert(circleMilestones).values(data).returning();
    revalidatePath(`/circles/${data.circleId}`);
    return { success: true, data: milestone };
  } catch (error) {
    console.error('Error creating milestone:', error);
    return { success: false, error: (error as Error).message };
  }
}

export async function updateMilestoneAction(milestoneId: string, updates: UpdateCircleMilestone) {
  try {
    const [milestone] = await db
      .update(circleMilestones)
      .set(updates)
      .where(eq(circleMilestones.id, milestoneId))
      .returning();
    if (milestone) {
      revalidatePath(`/circles/${milestone.circleId}`);
    }
    return { success: true, data: milestone };
  } catch (error) {
    console.error('Error updating milestone:', error);
    return { success: false, error: (error as Error).message };
  }
}

export async function deleteMilestoneAction(milestoneId: string) {
  try {
    const [deleted] = await db
      .delete(circleMilestones)
      .where(eq(circleMilestones.id, milestoneId))
      .returning();
    if (deleted) {
      revalidatePath(`/circles/${deleted.circleId}`);
    }
    return { success: true };
  } catch (error) {
    console.error('Error deleting milestone:', error);
    return { success: false, error: (error as Error).message };
  }
}
