'use server';

import { revalidatePath } from 'next/cache';
import { db, circles, circleMemberships, circleCategories, circleLocations } from '@platform/db/server';
import { eq } from 'drizzle-orm';
import type { InsertCircle, UpdateCircle } from '@platform/db';
import { generatePublicId } from '@platform/db';

function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
}

export async function createCircleAction(data: InsertCircle) {
  try {
    const slug = generateSlug(data.title);
    const publicId = generatePublicId();
    const [circle] = await db.insert(circles).values({ ...data, slug, publicId }).returning();

    // Auto-add creator as member with "creator" role
    await db.insert(circleMemberships).values({
      circleId: circle.id,
      userId: data.creatorId,
      role: 'creator',
    });

    // Wire taxonomy junctions
    if (data.primaryCategoryId) {
      await db.insert(circleCategories).values({
        circleId: circle.id,
        categoryId: data.primaryCategoryId,
        isPrimary: true,
      });
    }
    if (data.primaryLocationId) {
      await db.insert(circleLocations).values({
        circleId: circle.id,
        locationId: data.primaryLocationId,
        isPrimary: true,
      });
    }

    revalidatePath('/circles');
    return { success: true, data: circle };
  } catch (error) {
    console.error('Error creating circle:', error);
    return { success: false, error: (error as Error).message };
  }
}

export async function updateCircleAction(circleId: string, updates: UpdateCircle) {
  try {
    const [circle] = await db
      .update(circles)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(circles.id, circleId))
      .returning();
    revalidatePath('/circles');
    revalidatePath(`/circles/${circleId}`);
    return { success: true, data: circle };
  } catch (error) {
    console.error('Error updating circle:', error);
    return { success: false, error: (error as Error).message };
  }
}

export async function deleteCircleAction(circleId: string) {
  try {
    await db.delete(circles).where(eq(circles.id, circleId));
    revalidatePath('/circles');
    return { success: true };
  } catch (error) {
    console.error('Error deleting circle:', error);
    return { success: false, error: (error as Error).message };
  }
}
