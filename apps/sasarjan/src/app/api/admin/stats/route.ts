import { NextResponse } from 'next/server';
import { db, globalProfiles, posts, likes, comments, userProfiles, userAppMemberships, apps, profileTypes } from '@platform/db/server';
import { verifyAdmin } from '@/lib/admin-auth';
import { sql, gte, eq } from 'drizzle-orm';

export async function GET(request: Request) {
  const admin = await verifyAdmin(request);
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });

  const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);

  const [
    totalUsersResult,
    totalPostsResult,
    totalLikesResult,
    totalCommentsResult,
    adminUsersResult,
    postsByType,
    profileTypeDistribution,
    usersPerApp,
    userGrowth,
    postGrowth,
    recentUsers,
    recentPosts,
  ] = await Promise.all([
    // Totals
    db.select({ count: sql<number>`count(*)::int` }).from(globalProfiles),
    db.select({ count: sql<number>`count(*)::int` }).from(posts),
    db.select({ count: sql<number>`count(*)::int` }).from(likes),
    db.select({ count: sql<number>`count(*)::int` }).from(comments),
    db.select({ count: sql<number>`count(*)::int` }).from(globalProfiles).where(eq(globalProfiles.isAdmin, true)),

    // Posts by type (dynamic — reflects whatever post types exist in DB)
    db.select({
      postType: posts.postType,
      count: sql<number>`count(*)::int`,
    }).from(posts).groupBy(posts.postType).orderBy(sql`count(*) desc`),

    // Profile type distribution (dynamic — pulls from profileTypes table)
    db.select({
      slug: profileTypes.slug,
      label: profileTypes.label,
      count: sql<number>`count(user_profiles.id)::int`,
    })
      .from(profileTypes)
      .leftJoin(userProfiles, eq(userProfiles.profileTypeId, profileTypes.id))
      .groupBy(profileTypes.slug, profileTypes.label)
      .orderBy(sql`count(user_profiles.id) desc`),

    // Users per app (dynamic — pulls from apps table)
    db.select({
      slug: apps.slug,
      name: apps.name,
      count: sql<number>`count(user_app_memberships.id)::int`,
    })
      .from(apps)
      .leftJoin(userAppMemberships, eq(userAppMemberships.appId, apps.id))
      .groupBy(apps.slug, apps.name)
      .orderBy(sql`count(user_app_memberships.id) desc`),

    // User growth last 30 days (daily)
    db.select({
      date: sql<string>`date_trunc('day', ${globalProfiles.createdAt})::text`,
      count: sql<number>`count(*)::int`,
    })
      .from(globalProfiles)
      .where(gte(globalProfiles.createdAt, thirtyDaysAgo))
      .groupBy(sql`date_trunc('day', ${globalProfiles.createdAt})`)
      .orderBy(sql`date_trunc('day', ${globalProfiles.createdAt})`),

    // Post growth last 30 days (daily)
    db.select({
      date: sql<string>`date_trunc('day', ${posts.createdAt})::text`,
      count: sql<number>`count(*)::int`,
    })
      .from(posts)
      .where(gte(posts.createdAt, thirtyDaysAgo))
      .groupBy(sql`date_trunc('day', ${posts.createdAt})`)
      .orderBy(sql`date_trunc('day', ${posts.createdAt})`),

    // Recent 8 users
    db.select({
      id: globalProfiles.id,
      fullName: globalProfiles.fullName,
      email: globalProfiles.email,
      isAdmin: globalProfiles.isAdmin,
      createdAt: globalProfiles.createdAt,
    })
      .from(globalProfiles)
      .orderBy(sql`${globalProfiles.createdAt} desc`)
      .limit(8),

    // Recent 8 posts
    db.select({
      id: posts.id,
      title: posts.title,
      description: posts.description,
      postType: posts.postType,
      createdAt: posts.createdAt,
      authorName: globalProfiles.fullName,
    })
      .from(posts)
      .leftJoin(globalProfiles, eq(posts.userId, globalProfiles.id))
      .orderBy(sql`${posts.createdAt} desc`)
      .limit(8),
  ]);

  return NextResponse.json({
    totals: {
      users: totalUsersResult[0]?.count ?? 0,
      posts: totalPostsResult[0]?.count ?? 0,
      likes: totalLikesResult[0]?.count ?? 0,
      comments: totalCommentsResult[0]?.count ?? 0,
      admins: adminUsersResult[0]?.count ?? 0,
    },
    postsByType,
    profileTypeDistribution,
    usersPerApp,
    userGrowth,
    postGrowth,
    recentUsers,
    recentPosts,
  });
}
