import { NextResponse } from 'next/server';
import { db, globalProfiles, userAppMemberships, userProfiles, profileTypes, apps } from '@platform/db/server';
import { verifyAdmin } from '@/lib/admin-auth';
import { sql, ilike, eq } from 'drizzle-orm';

export async function GET(request: Request) {
  const admin = await verifyAdmin(request);
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });

  const { searchParams } = new URL(request.url);
  const search = searchParams.get('search') ?? '';
  const page = parseInt(searchParams.get('page') ?? '1', 10);
  const limit = 20;
  const offset = (page - 1) * limit;

  const where = search
    ? sql`(${globalProfiles.fullName} ilike ${'%' + search + '%'} or ${globalProfiles.email} ilike ${'%' + search + '%'})`
    : undefined;

  const [users, totalResult] = await Promise.all([
    db
      .select({
        id: globalProfiles.id,
        fullName: globalProfiles.fullName,
        email: globalProfiles.email,
        location: globalProfiles.location,
        isAdmin: globalProfiles.isAdmin,
        createdAt: globalProfiles.createdAt,
      })
      .from(globalProfiles)
      .where(where)
      .orderBy(sql`${globalProfiles.createdAt} desc`)
      .limit(limit)
      .offset(offset),

    db.select({ count: sql<number>`count(*)::int` }).from(globalProfiles).where(where),
  ]);

  // Enrich with app memberships + profile types
  const userIds = users.map((u: any) => u.id);
  const memberships = userIds.length
    ? await db
        .select({ userId: userAppMemberships.userId, appSlug: apps.slug })
        .from(userAppMemberships)
        .leftJoin(apps, eq(apps.id, userAppMemberships.appId))
        .where(sql`${userAppMemberships.userId} = ANY(${sql.raw(`ARRAY[${userIds.map((id: any) => `'${id}'`).join(',')}]::uuid[]`)})`)
    : [];

  const profileTypeRows = userIds.length
    ? await db
        .select({ userId: userProfiles.userId, slug: profileTypes.slug, label: profileTypes.label })
        .from(userProfiles)
        .leftJoin(profileTypes, eq(profileTypes.id, userProfiles.profileTypeId))
        .where(sql`${userProfiles.userId} = ANY(${sql.raw(`ARRAY[${userIds.map((id: any) => `'${id}'`).join(',')}]::uuid[]`)})`)
    : [];

  const enriched = users.map((u: any) => ({
    ...u,
    apps: memberships.filter((m: any) => m.userId === u.id).map((m: any) => m.appSlug).filter(Boolean),
    profileTypes: profileTypeRows.filter((p: any) => p.userId === u.id).map((p: any) => p.slug).filter(Boolean),
  }));

  return NextResponse.json({
    users: enriched,
    total: totalResult[0]?.count ?? 0,
    page,
    pages: Math.ceil((totalResult[0]?.count ?? 0) / limit),
  });
}
