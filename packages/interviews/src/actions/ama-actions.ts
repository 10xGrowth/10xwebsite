'use server';

import { revalidatePath } from 'next/cache';
import {
  db,
  interviewAmaQuestions,
  interviewAmaAnswers,
  interviewAmaUpvotes,
  changemakerInterviews,
} from '@platform/db/server';
import { and, eq, sql } from 'drizzle-orm';
import type {
  InsertInterviewAmaQuestion,
  InsertInterviewAmaAnswer,
} from '@platform/db';

async function revalidateByInterviewId(interviewId: string) {
  const [interview] = await db
    .select({ handle: changemakerInterviews.handle })
    .from(changemakerInterviews)
    .where(eq(changemakerInterviews.id, interviewId));
  if (interview?.handle) {
    revalidatePath(`/changemakers/${interview.handle}`);
  }
}

export async function askQuestionAction(data: InsertInterviewAmaQuestion) {
  try {
    const [question] = await db.insert(interviewAmaQuestions).values(data).returning();
    await revalidateByInterviewId(data.interviewId);
    return { success: true, data: question };
  } catch (error) {
    console.error('Error asking question:', error);
    return { success: false, error: (error as Error).message };
  }
}

export async function answerQuestionAction(data: InsertInterviewAmaAnswer) {
  try {
    const [answer] = await db
      .insert(interviewAmaAnswers)
      .values(data)
      .onConflictDoUpdate({
        target: interviewAmaAnswers.questionId,
        set: {
          body: data.body,
          mediaUrl: data.mediaUrl,
          kind: data.kind,
          updatedAt: new Date(),
        },
      })
      .returning();
    await db
      .update(interviewAmaQuestions)
      .set({ status: 'answered', answeredAt: new Date() })
      .where(eq(interviewAmaQuestions.id, data.questionId));
    await revalidateByInterviewId(data.interviewId);
    return { success: true, data: answer };
  } catch (error) {
    console.error('Error answering question:', error);
    return { success: false, error: (error as Error).message };
  }
}

export async function toggleUpvoteAction(questionId: string, userId: string) {
  try {
    const [existing] = await db
      .select()
      .from(interviewAmaUpvotes)
      .where(
        and(
          eq(interviewAmaUpvotes.questionId, questionId),
          eq(interviewAmaUpvotes.userId, userId),
        ),
      );

    const [question] = await db
      .select({ interviewId: interviewAmaQuestions.interviewId })
      .from(interviewAmaQuestions)
      .where(eq(interviewAmaQuestions.id, questionId));
    if (!question) return { success: false, error: 'Question not found' };

    if (existing) {
      await db
        .delete(interviewAmaUpvotes)
        .where(
          and(
            eq(interviewAmaUpvotes.questionId, questionId),
            eq(interviewAmaUpvotes.userId, userId),
          ),
        );
      await db
        .update(interviewAmaQuestions)
        .set({ upvoteCount: sql`${interviewAmaQuestions.upvoteCount} - 1` })
        .where(eq(interviewAmaQuestions.id, questionId));
      await revalidateByInterviewId(question.interviewId);
      return { success: true, upvoted: false };
    }

    await db.insert(interviewAmaUpvotes).values({ questionId, userId });
    await db
      .update(interviewAmaQuestions)
      .set({ upvoteCount: sql`${interviewAmaQuestions.upvoteCount} + 1` })
      .where(eq(interviewAmaQuestions.id, questionId));
    await revalidateByInterviewId(question.interviewId);
    return { success: true, upvoted: true };
  } catch (error) {
    console.error('Error toggling upvote:', error);
    return { success: false, error: (error as Error).message };
  }
}

export async function hideQuestionAction(questionId: string) {
  try {
    const [question] = await db
      .update(interviewAmaQuestions)
      .set({ status: 'hidden' })
      .where(eq(interviewAmaQuestions.id, questionId))
      .returning();
    if (question) await revalidateByInterviewId(question.interviewId);
    return { success: true };
  } catch (error) {
    console.error('Error hiding question:', error);
    return { success: false, error: (error as Error).message };
  }
}
