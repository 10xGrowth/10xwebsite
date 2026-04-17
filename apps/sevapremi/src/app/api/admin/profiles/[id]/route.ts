import { NextResponse } from 'next/server';
import {
  asc,
  db,
  apps,
  changemakerInterviews,
  desc,
  eq,
  globalProfiles,
  profileTypes,
  updateGlobalProfileSchema,
  userProfiles,
} from '@platform/db/server';
import { verifyAdmin } from '@/lib/admin-auth';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const admin = await verifyAdmin(request);
  if (!admin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
  }

  const { id } = await params;

  const [user, profiles, interview] = await Promise.all([
    db
      .select({
        id: globalProfiles.id,
        fullName: globalProfiles.fullName,
        email: globalProfiles.email,
        phone: globalProfiles.phone,
        avatarUrl: globalProfiles.avatarUrl,
        dateOfBirth: globalProfiles.dateOfBirth,
        location: globalProfiles.location,
        isAdmin: globalProfiles.isAdmin,
        createdAt: globalProfiles.createdAt,
        updatedAt: globalProfiles.updatedAt,
      })
      .from(globalProfiles)
      .where(eq(globalProfiles.id, id))
      .limit(1),
    db
      .select({
        id: userProfiles.id,
        userId: userProfiles.userId,
        appId: userProfiles.appId,
        appName: apps.name,
        appSlug: apps.slug,
        profileTypeId: userProfiles.profileTypeId,
        profileTypeLabel: profileTypes.label,
        profileTypeSlug: profileTypes.slug,
        title: userProfiles.title,
        bio: userProfiles.bio,
        organization: userProfiles.organization,
        isPrimary: userProfiles.isPrimary,
        createdAt: userProfiles.createdAt,
        updatedAt: userProfiles.updatedAt,
      })
      .from(userProfiles)
      .leftJoin(apps, eq(apps.id, userProfiles.appId))
      .leftJoin(profileTypes, eq(profileTypes.id, userProfiles.profileTypeId))
      .where(eq(userProfiles.userId, id))
      .orderBy(desc(userProfiles.isPrimary), asc(apps.name), asc(userProfiles.title)),
    db
      .select({
        id: changemakerInterviews.id,
        appId: changemakerInterviews.appId,
        appName: apps.name,
        appSlug: apps.slug,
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
      })
      .from(changemakerInterviews)
      .leftJoin(apps, eq(apps.id, changemakerInterviews.appId))
      .where(eq(changemakerInterviews.userId, id))
      .limit(1),
  ]);

  if (!user[0]) {
    return NextResponse.json({ error: 'User not found' }, { status: 404 });
  }

  return NextResponse.json({
    user: user[0],
    profiles,
    interview: interview[0] ?? null,
  });
}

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

  const parsed = updateGlobalProfileSchema.safeParse({
    fullName: body.fullName,
    phone: body.phone,
    avatarUrl: body.avatarUrl,
    dateOfBirth: body.dateOfBirth,
    location: body.location,
  });

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? 'Invalid profile payload' },
      { status: 400 },
    );
  }

  const nextIsAdmin =
    typeof body.isAdmin === 'boolean' ? body.isAdmin : undefined;

  if (admin.userId === id && nextIsAdmin === false) {
    return NextResponse.json(
      { error: 'You cannot remove your own admin access.' },
      { status: 400 },
    );
  }

  const updateData: Record<string, unknown> = {
    ...parsed.data,
    updatedAt: new Date(),
  };

  if (nextIsAdmin !== undefined) {
    updateData.isAdmin = nextIsAdmin;
  }

  const [updatedUser] = await db
    .update(globalProfiles)
    .set(updateData)
    .where(eq(globalProfiles.id, id))
    .returning({
      id: globalProfiles.id,
      fullName: globalProfiles.fullName,
      email: globalProfiles.email,
      phone: globalProfiles.phone,
      avatarUrl: globalProfiles.avatarUrl,
      dateOfBirth: globalProfiles.dateOfBirth,
      location: globalProfiles.location,
      isAdmin: globalProfiles.isAdmin,
      createdAt: globalProfiles.createdAt,
      updatedAt: globalProfiles.updatedAt,
    });

  if (!updatedUser) {
    return NextResponse.json({ error: 'User not found' }, { status: 404 });
  }

  return NextResponse.json({ success: true, user: updatedUser });
}
