'use server';

import { revalidatePath } from 'next/cache';
import { db, circleMemberships } from '@platform/db/server';
import { and, eq } from 'drizzle-orm';

export async function joinCircleAction(circleId: string, userId: string) {
  try {
    // Check if already a member
    const existing = await db.query.circleMemberships.findFirst({
      where: and(
        eq(circleMemberships.circleId, circleId),
        eq(circleMemberships.userId, userId),
      ),
    });

    if (existing) {
      return { success: false, error: 'Already a member of this circle' };
    }

    const [membership] = await db
      .insert(circleMemberships)
      .values({ circleId, userId, role: 'member' })
      .returning();

    revalidatePath(`/circles/${circleId}`);
    return { success: true, data: membership };
  } catch (error) {
    console.error('Error joining circle:', error);
    return { success: false, error: (error as Error).message };
  }
}

export async function leaveCircleAction(circleId: string, userId: string) {
  try {
    await db
      .delete(circleMemberships)
      .where(
        and(
          eq(circleMemberships.circleId, circleId),
          eq(circleMemberships.userId, userId),
        ),
      );

    revalidatePath(`/circles/${circleId}`);
    return { success: true };
  } catch (error) {
    console.error('Error leaving circle:', error);
    return { success: false, error: (error as Error).message };
  }
}

export async function updateMemberRoleAction(
  circleId: string,
  userId: string,
  role: 'admin' | 'member',
) {
  try {
    const [membership] = await db
      .update(circleMemberships)
      .set({ role })
      .where(
        and(
          eq(circleMemberships.circleId, circleId),
          eq(circleMemberships.userId, userId),
        ),
      )
      .returning();

    revalidatePath(`/circles/${circleId}`);
    return { success: true, data: membership };
  } catch (error) {
    console.error('Error updating member role:', error);
    return { success: false, error: (error as Error).message };
  }
}
