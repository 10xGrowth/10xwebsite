import { NextResponse } from 'next/server';
import {
  and,
  db,
  eq,
  updateUserProfileSchema,
  userProfiles,
} from '@platform/db/server';
import { verifyAdmin } from '@/lib/admin-auth';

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

  const parsed = updateUserProfileSchema.safeParse({
    title: body.title,
    bio: body.bio,
    organization: body.organization,
    metadata: body.metadata,
    isPrimary: body.isPrimary,
  });

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? 'Invalid profile payload' },
      { status: 400 },
    );
  }

  const [existing] = await db
    .select({
      id: userProfiles.id,
      userId: userProfiles.userId,
      appId: userProfiles.appId,
    })
    .from(userProfiles)
    .where(eq(userProfiles.id, id))
    .limit(1);

  if (!existing) {
    return NextResponse.json({ error: 'Profile not found' }, { status: 404 });
  }

  const updateData = {
    ...parsed.data,
    updatedAt: new Date(),
  };

  if (parsed.data.isPrimary) {
    await db
      .update(userProfiles)
      .set({ isPrimary: false, updatedAt: new Date() })
      .where(
        and(
          eq(userProfiles.userId, existing.userId),
          eq(userProfiles.appId, existing.appId),
        ),
      );
  }

  const [updatedProfile] = await db
    .update(userProfiles)
    .set(updateData)
    .where(eq(userProfiles.id, id))
    .returning({
      id: userProfiles.id,
      userId: userProfiles.userId,
      appId: userProfiles.appId,
      profileTypeId: userProfiles.profileTypeId,
      title: userProfiles.title,
      bio: userProfiles.bio,
      organization: userProfiles.organization,
      isPrimary: userProfiles.isPrimary,
      createdAt: userProfiles.createdAt,
      updatedAt: userProfiles.updatedAt,
    });

  return NextResponse.json({ success: true, profile: updatedProfile });
}
