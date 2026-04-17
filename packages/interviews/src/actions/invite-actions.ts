'use server';

import { revalidatePath } from 'next/cache';
import { randomBytes } from 'crypto';
import {
  db,
  interviewInvites,
  changemakerInterviews,
  interviewSections,
  globalProfiles,
} from '@platform/db/server';
import { eq } from 'drizzle-orm';
import type { InsertInterviewInvite } from '@platform/db';
import { DEFAULT_SECTIONS } from '../lib/section-kinds';
import { slugifyHandle } from '../lib/handle';

function mintToken(): string {
  return randomBytes(24).toString('hex');
}

export async function createInviteAction(
  data: Omit<InsertInterviewInvite, 'token' | 'expiresAt'> & { ttlDays?: number },
) {
  try {
    const ttlDays = data.ttlDays ?? 30;
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + ttlDays);
    const token = mintToken();

    const [invite] = await db
      .insert(interviewInvites)
      .values({
        inviterId: data.inviterId,
        appId: data.appId,
        inviteeEmail: data.inviteeEmail,
        inviteeName: data.inviteeName ?? null,
        personalNote: data.personalNote ?? null,
        token,
        expiresAt,
      })
      .returning();
    revalidatePath('/dashboard/my-interview/invites');
    return { success: true, data: invite };
  } catch (error) {
    console.error('Error creating invite:', error);
    return { success: false, error: (error as Error).message };
  }
}

export async function acceptInviteAction(token: string, acceptingUserId: string) {
  try {
    const [invite] = await db
      .select()
      .from(interviewInvites)
      .where(eq(interviewInvites.token, token));
    if (!invite) return { success: false, error: 'Invite not found' };
    if (invite.status !== 'pending') {
      return { success: false, error: `Invite is ${invite.status}` };
    }
    if (invite.expiresAt && invite.expiresAt < new Date()) {
      await db
        .update(interviewInvites)
        .set({ status: 'expired' })
        .where(eq(interviewInvites.id, invite.id));
      return { success: false, error: 'Invite has expired' };
    }

    // If the accepting user already has an interview, just mark invite accepted.
    const [existingInterview] = await db
      .select()
      .from(changemakerInterviews)
      .where(eq(changemakerInterviews.userId, acceptingUserId));

    let interviewId = existingInterview?.id;
    let handle = existingInterview?.handle;

    if (!existingInterview) {
      const [profile] = await db
        .select({ fullName: globalProfiles.fullName })
        .from(globalProfiles)
        .where(eq(globalProfiles.id, acceptingUserId));

      const displayName = invite.inviteeName || profile?.fullName || 'Changemaker';
      const baseHandle = slugifyHandle(displayName) || `changemaker-${acceptingUserId.slice(0, 8)}`;

      // Collision resolution server-side (fast path).
      let candidate = baseHandle;
      let n = 1;
      while (n < 50) {
        const [clash] = await db
          .select({ id: changemakerInterviews.id })
          .from(changemakerInterviews)
          .where(eq(changemakerInterviews.handle, candidate));
        if (!clash) break;
        n += 1;
        candidate = `${baseHandle}-${n}`;
      }
      handle = candidate;

      const [created] = await db
        .insert(changemakerInterviews)
        .values({
          userId: acceptingUserId,
          appId: invite.appId,
          handle,
          displayName,
          visibility: 'draft',
        })
        .returning();
      interviewId = created.id;

      await db.insert(interviewSections).values(
        DEFAULT_SECTIONS.map((s) => ({
          interviewId: created.id,
          kind: s.kind,
          title: s.title,
          description: s.description,
          position: s.position,
        })),
      );
    }

    await db
      .update(interviewInvites)
      .set({
        status: 'accepted',
        acceptedAt: new Date(),
        acceptedInterviewId: interviewId ?? null,
      })
      .where(eq(interviewInvites.id, invite.id));

    revalidatePath('/dashboard/my-interview');
    return { success: true, data: { interviewId, handle } };
  } catch (error) {
    console.error('Error accepting invite:', error);
    return { success: false, error: (error as Error).message };
  }
}

export async function revokeInviteAction(inviteId: string, actorUserId: string) {
  try {
    const [invite] = await db
      .select()
      .from(interviewInvites)
      .where(eq(interviewInvites.id, inviteId));
    if (!invite) return { success: false, error: 'Invite not found' };
    if (invite.inviterId !== actorUserId) return { success: false, error: 'Not authorized' };
    await db
      .update(interviewInvites)
      .set({ status: 'revoked' })
      .where(eq(interviewInvites.id, inviteId));
    revalidatePath('/dashboard/my-interview/invites');
    return { success: true };
  } catch (error) {
    console.error('Error revoking invite:', error);
    return { success: false, error: (error as Error).message };
  }
}
