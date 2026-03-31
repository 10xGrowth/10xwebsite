'use server';

import { revalidatePath } from 'next/cache';
import { db, posts, postResponses, notifications } from '@platform/db/server';
import { eq, and, sql } from 'drizzle-orm';

interface SubmitResponseData {
  postId: string;
  userId?: string;
  appId: string;
  name: string;
  email: string;
  phone?: string;
  message?: string;
  responseData?: Record<string, unknown>;
}

export async function submitResponseAction(data: SubmitResponseData) {
  try {
    if (!data.name || !data.email || !data.postId || !data.appId) {
      return { success: false, error: 'Name, email, post, and app are required' };
    }

    // Check post exists and has responses enabled
    const [post] = await db.select().from(posts).where(eq(posts.id, data.postId)).limit(1);
    if (!post) return { success: false, error: 'Post not found' };
    if (!post.responsesEnabled) return { success: false, error: 'Responses are not enabled for this post' };

    // Check for duplicate (same email on same post)
    const [existing] = await db
      .select({ id: postResponses.id })
      .from(postResponses)
      .where(and(eq(postResponses.postId, data.postId), eq(postResponses.email, data.email)))
      .limit(1);
    if (existing) return { success: false, error: 'You have already responded to this post' };

    // Rate limit: max 5 responses per email per hour
    const [rateCheck] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(postResponses)
      .where(
        and(
          eq(postResponses.email, data.email),
          sql`${postResponses.createdAt} > now() - interval '1 hour'`
        )
      );
    if (rateCheck && rateCheck.count >= 5) {
      return { success: false, error: 'Too many responses. Please try again later.' };
    }

    // Insert response
    const [response] = await db.insert(postResponses).values({
      postId: data.postId,
      userId: data.userId ?? null,
      appId: data.appId,
      name: data.name,
      email: data.email,
      phone: data.phone ?? null,
      message: data.message ?? null,
      responseData: data.responseData ?? {},
    }).returning();

    // Increment responses count on post
    await db.update(posts)
      .set({ responsesCount: sql`${posts.responsesCount} + 1` })
      .where(eq(posts.id, data.postId));

    // Create notification for post creator
    await db.insert(notifications).values({
      userId: post.userId,
      appId: post.appId,
      type: 'new_response',
      title: `New response on "${post.title ?? 'your post'}"`,
      body: `${data.name} responded`,
      link: `/community/${post.id}`,
    });

    revalidatePath('/community');
    revalidatePath(`/community/${data.postId}`);
    return { success: true, data: response };
  } catch (error) {
    console.error('Error submitting response:', error);
    return { success: false, error: (error as Error).message };
  }
}

export async function updateResponseStatusAction(
  responseId: string,
  status: 'confirmed' | 'cancelled'
) {
  try {
    const [response] = await db
      .update(postResponses)
      .set({ status, updatedAt: new Date() })
      .where(eq(postResponses.id, responseId))
      .returning();

    revalidatePath('/community');
    return { success: true, data: response };
  } catch (error) {
    console.error('Error updating response status:', error);
    return { success: false, error: (error as Error).message };
  }
}

export async function deleteResponseAction(responseId: string) {
  try {
    // Get the response to find its postId before deleting
    const [response] = await db
      .select({ postId: postResponses.postId })
      .from(postResponses)
      .where(eq(postResponses.id, responseId))
      .limit(1);

    if (!response) return { success: false, error: 'Response not found' };

    await db.delete(postResponses).where(eq(postResponses.id, responseId));

    // Decrement responses count
    await db.update(posts)
      .set({ responsesCount: sql`GREATEST(${posts.responsesCount} - 1, 0)` })
      .where(eq(posts.id, response.postId));

    revalidatePath('/community');
    return { success: true };
  } catch (error) {
    console.error('Error deleting response:', error);
    return { success: false, error: (error as Error).message };
  }
}

export async function getPostResponsesAction(postId: string) {
  try {
    const responses = await db
      .select()
      .from(postResponses)
      .where(eq(postResponses.postId, postId))
      .orderBy(postResponses.createdAt);
    return { success: true, data: responses };
  } catch (error) {
    console.error('Error fetching responses:', error);
    return { success: false, error: (error as Error).message, data: [] };
  }
}

export async function getAllResponsesAction(appId: string) {
  try {
    const responses = await db
      .select({
        response: postResponses,
        postTitle: posts.title,
        postType: posts.postType,
      })
      .from(postResponses)
      .innerJoin(posts, eq(postResponses.postId, posts.id))
      .where(eq(postResponses.appId, appId))
      .orderBy(postResponses.createdAt);
    return { success: true, data: responses };
  } catch (error) {
    console.error('Error fetching all responses:', error);
    return { success: false, error: (error as Error).message, data: [] };
  }
}

export async function exportResponsesCsvAction(postId: string) {
  try {
    const responses = await db
      .select()
      .from(postResponses)
      .where(eq(postResponses.postId, postId))
      .orderBy(postResponses.createdAt);

    const header = 'Name,Email,Phone,Message,Status,Date';
    const rows = responses.map((r: { name: string; email: string; phone: string | null; message: string | null; status: string; createdAt: Date | null }) =>
      [
        `"${r.name}"`,
        `"${r.email}"`,
        `"${r.phone ?? ''}"`,
        `"${(r.message ?? '').replace(/"/g, '""')}"`,
        r.status,
        r.createdAt?.toISOString() ?? '',
      ].join(',')
    );

    return { success: true, csvData: [header, ...rows].join('\n') };
  } catch (error) {
    console.error('Error exporting responses:', error);
    return { success: false, error: (error as Error).message };
  }
}
