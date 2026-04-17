import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';
import {
  changemakerInterviews,
  db,
  eq,
  updateChangemakerInterviewSchema,
} from '@platform/db/server';
import { verifyAdmin } from '@/lib/admin-auth';
import { snapshotInterviewAction } from '@platform/interviews/server';

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const admin = await verifyAdmin(request);
  if (!admin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
  }

  const { id } = await params;
  const body = await request.json();

  const parsed = updateChangemakerInterviewSchema.safeParse({
    displayName: body.displayName,
    tagline: body.tagline,
    photoUrl: body.photoUrl,
    introVideoUrl: body.introVideoUrl,
    introVideoKind: body.introVideoKind,
    locationText: body.locationText,
    focusAreas: body.focusAreas,
    visibility: body.visibility,
    summary: body.summary,
  });

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? 'Invalid interview payload' },
      { status: 400 },
    );
  }

  const [existingInterview] = await db
    .select({
      id: changemakerInterviews.id,
      handle: changemakerInterviews.handle,
    })
    .from(changemakerInterviews)
    .where(eq(changemakerInterviews.id, id))
    .limit(1);

  if (!existingInterview) {
    return NextResponse.json({ error: 'Interview not found' }, { status: 404 });
  }

  await snapshotInterviewAction(id, admin.userId, 'superadmin edit');

  const [updatedInterview] = await db
    .update(changemakerInterviews)
    .set({
      ...parsed.data,
      isFeatured:
        typeof body.isFeatured === 'boolean' ? body.isFeatured : undefined,
      updatedAt: new Date(),
    })
    .where(eq(changemakerInterviews.id, id))
    .returning({
      id: changemakerInterviews.id,
      appId: changemakerInterviews.appId,
      userId: changemakerInterviews.userId,
      handle: changemakerInterviews.handle,
      displayName: changemakerInterviews.displayName,
      tagline: changemakerInterviews.tagline,
      photoUrl: changemakerInterviews.photoUrl,
      introVideoUrl: changemakerInterviews.introVideoUrl,
      introVideoKind: changemakerInterviews.introVideoKind,
      locationText: changemakerInterviews.locationText,
      focusAreas: changemakerInterviews.focusAreas,
      isFeatured: changemakerInterviews.isFeatured,
      visibility: changemakerInterviews.visibility,
      summary: changemakerInterviews.summary,
      publishedAt: changemakerInterviews.publishedAt,
      updatedAt: changemakerInterviews.updatedAt,
    });

  revalidatePath('/changemakers');
  revalidatePath(`/changemakers/${existingInterview.handle}`);
  revalidatePath('/dashboard/my-interview');

  return NextResponse.json({ success: true, interview: updatedInterview });
}
