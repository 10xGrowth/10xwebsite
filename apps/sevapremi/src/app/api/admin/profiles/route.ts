import { NextResponse } from 'next/server';
import {
  db,
  globalProfiles,
  userAppMemberships,
  userProfiles,
  profileTypes,
  apps,
  changemakerInterviews,
  count,
  desc,
  eq,
  ilike,
  inArray,
  or,
} from '@platform/db/server';
import { verifyAdmin } from '@/lib/admin-auth';

type CountRow = {
  count: number | string;
};

type UserRow = {
  id: string;
  fullName: string;
  email: string;
  location: string | null;
  isAdmin: boolean;
  createdAt: Date;
};

type MembershipRow = {
  userId: string;
  appSlug: string | null;
};

type ProfileTypeRow = {
  userId: string;
  slug: string | null;
};

type InterviewRow = {
  userId: string;
  handle: string;
  visibility: string;
};

function isPresent<T>(value: T | null | undefined): value is T {
  return value !== null && value !== undefined;
}

export async function GET(request: Request) {
  const admin = await verifyAdmin(request);
  if (!admin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
  }

  const { searchParams } = new URL(request.url);
  const search = searchParams.get('search')?.trim() ?? '';
  const page = Math.max(1, Number.parseInt(searchParams.get('page') ?? '1', 10) || 1);
  const limit = 20;
  const offset = (page - 1) * limit;

  const whereClause = search
    ? or(
        ilike(globalProfiles.fullName, `%${search}%`),
        ilike(globalProfiles.email, `%${search}%`),
      )
    : undefined;

  const [users, totalResult, adminResult, interviewResult, publicInterviewResult] =
    (await Promise.all([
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
        .where(whereClause)
        .orderBy(desc(globalProfiles.createdAt))
        .limit(limit)
        .offset(offset),
      db.select({ count: count() }).from(globalProfiles).where(whereClause),
      db
        .select({ count: count() })
        .from(globalProfiles)
        .where(eq(globalProfiles.isAdmin, true)),
      db.select({ count: count() }).from(changemakerInterviews),
      db
        .select({ count: count() })
        .from(changemakerInterviews)
        .where(eq(changemakerInterviews.visibility, 'public')),
    ])) as [UserRow[], CountRow[], CountRow[], CountRow[], CountRow[]];

  const userIds = users.map((user) => user.id);

  const [memberships, profileRows, interviewRows] = userIds.length
    ? ((await Promise.all([
        db
          .select({
            userId: userAppMemberships.userId,
            appSlug: apps.slug,
          })
          .from(userAppMemberships)
          .leftJoin(apps, eq(apps.id, userAppMemberships.appId))
          .where(inArray(userAppMemberships.userId, userIds)),
        db
          .select({
            userId: userProfiles.userId,
            slug: profileTypes.slug,
          })
          .from(userProfiles)
          .leftJoin(profileTypes, eq(profileTypes.id, userProfiles.profileTypeId))
          .where(inArray(userProfiles.userId, userIds)),
        db
          .select({
            userId: changemakerInterviews.userId,
            handle: changemakerInterviews.handle,
            visibility: changemakerInterviews.visibility,
          })
          .from(changemakerInterviews)
          .where(inArray(changemakerInterviews.userId, userIds)),
      ])) as [MembershipRow[], ProfileTypeRow[], InterviewRow[]])
    : [[], [], []];

  const enrichedUsers = users.map((user) => {
    const interview = interviewRows.find((row) => row.userId === user.id) ?? null;

    return {
      ...user,
      apps: memberships
        .filter((membership) => membership.userId === user.id)
        .map((membership) => membership.appSlug)
        .filter(isPresent),
      profileTypes: profileRows
        .filter((profile) => profile.userId === user.id)
        .map((profile) => profile.slug)
        .filter(isPresent),
      hasInterview: Boolean(interview),
      interviewHandle: interview?.handle ?? null,
      interviewVisibility: interview?.visibility ?? null,
    };
  });

  const total = Number(totalResult[0]?.count ?? 0);

  return NextResponse.json({
    users: enrichedUsers,
    total,
    page,
    pages: Math.max(1, Math.ceil(total / limit)),
    stats: {
      totalUsers: total,
      admins: Number(adminResult[0]?.count ?? 0),
      interviews: Number(interviewResult[0]?.count ?? 0),
      publicInterviews: Number(publicInterviewResult[0]?.count ?? 0),
    },
  });
}
