import { NextRequest, NextResponse } from 'next/server';
import {
  db,
  circles, globalProfiles, circleMemberships, locations, apps, userProfiles, categories,
  and, desc, eq, count, isNotNull, inArray,
} from '@platform/db/server';

const APP_SLUG     = 'sevapremi';
const LIMIT        = 6;
const MIN_FALLBACK = 3;

// Resolve the selected category ID plus all its descendants
async function resolveCategoryIds(categoryId: string): Promise<string[]> {
  const allCats = await db
    .select({ id: categories.id, parentId: categories.parentId })
    .from(categories);

  function descendants(id: string): string[] {
    const children = allCats.filter((c) => c.parentId === id);
    return [id, ...children.flatMap((c) => descendants(c.id))];
  }

  return descendants(categoryId);
}

async function fetchCircles(
  appId: string,
  categoryIds: string[] | undefined,
  locationId: string | undefined,
) {
  return db
    .select({
      id:            circles.id,
      publicId:      circles.publicId,
      slug:          circles.slug,
      title:         circles.title,
      description:   circles.description,
      category:      circles.category,
      location:      circles.location,
      city:          circles.city,
      state:         circles.state,
      imageUrl:      circles.imageUrl,
      targetMembers: circles.targetMembers,
      createdAt:     circles.createdAt,
      creatorName:   globalProfiles.fullName,
      creatorAvatar: globalProfiles.avatarUrl,
    })
    .from(circles)
    .innerJoin(globalProfiles, eq(globalProfiles.id, circles.creatorId))
    .where(
      and(
        eq(circles.appId, appId),
        eq(circles.status, 'active'),
        categoryIds && categoryIds.length > 0
          ? inArray(circles.primaryCategoryId, categoryIds)
          : undefined,
        locationId ? eq(circles.primaryLocationId, locationId) : undefined,
      ),
    )
    .orderBy(desc(circles.createdAt))
    .limit(LIMIT);
}

async function attachMemberCounts<T extends { id: string }>(
  rows: T[],
): Promise<(T & { memberCount: number })[]> {
  if (rows.length === 0) return rows.map((r) => ({ ...r, memberCount: 0 }));
  const ids = rows.map((r) => r.id);
  const counts = await db
    .select({ circleId: circleMemberships.circleId, cnt: count() })
    .from(circleMemberships)
    .where(inArray(circleMemberships.circleId, ids))
    .groupBy(circleMemberships.circleId);
  const map = Object.fromEntries(counts.map((c) => [c.circleId, c.cnt]));
  return rows.map((r) => ({ ...r, memberCount: map[r.id] ?? 0 }));
}

async function fetchChangeleaders(appId: string, locationId: string | undefined) {
  const expr = count(circles.id);
  return db
    .select({
      userId:      circles.creatorId,
      name:        globalProfiles.fullName,
      avatar:      globalProfiles.avatarUrl,
      circleCount: expr,
    })
    .from(circles)
    .innerJoin(globalProfiles, eq(globalProfiles.id, circles.creatorId))
    .where(
      and(
        eq(circles.appId, appId),
        eq(circles.status, 'active'),
        locationId ? eq(circles.primaryLocationId, locationId) : undefined,
      ),
    )
    .groupBy(circles.creatorId, globalProfiles.fullName, globalProfiles.avatarUrl)
    .orderBy(desc(expr))
    .limit(LIMIT);
}

async function fetchFeatured(appId: string, role: 'volunteer' | 'donor') {
  const featuredCol =
    role === 'volunteer' ? userProfiles.featuredVolunteerAt : userProfiles.featuredDonorAt;

  return db
    .select({
      userId:     userProfiles.userId,
      profileId:  userProfiles.id,
      title:      userProfiles.title,
      bio:        userProfiles.bio,
      featuredAt: featuredCol,
      name:       globalProfiles.fullName,
      avatar:     globalProfiles.avatarUrl,
    })
    .from(userProfiles)
    .innerJoin(globalProfiles, eq(globalProfiles.id, userProfiles.userId))
    .where(and(eq(userProfiles.appId, appId), isNotNull(featuredCol)))
    .orderBy(desc(featuredCol))
    .limit(8);
}

export async function GET(req: NextRequest) {
  if (!db) {
    return NextResponse.json({ error: 'db unavailable' }, { status: 503 });
  }

  const { searchParams } = req.nextUrl;
  const categoryId = searchParams.get('categoryId') ?? undefined;
  const locationId = searchParams.get('locationId') ?? undefined;

  // 1. Resolve appId
  const [appRow] = await db
    .select({ id: apps.id })
    .from(apps)
    .where(eq(apps.slug, APP_SLUG))
    .limit(1);
  if (!appRow) return NextResponse.json({ error: 'app not found' }, { status: 500 });
  const appId = appRow.id;

  // 2. Resolve category IDs (selected + all descendants)
  const categoryIds = categoryId ? await resolveCategoryIds(categoryId) : undefined;

  // 3. Resolve parent location (for state-level fallback)
  let parentLocationId: string | undefined;
  if (locationId) {
    const [loc] = await db
      .select({ parentId: locations.parentId })
      .from(locations)
      .where(eq(locations.id, locationId))
      .limit(1);
    parentLocationId = loc?.parentId ?? undefined;
  }

  // 4. Circles with fallback ladder: city → state → India
  let fallbackLevel: 'city' | 'state' | 'india' = 'city';
  let circleRows = await fetchCircles(appId, categoryIds, locationId);
  if (circleRows.length < MIN_FALLBACK && parentLocationId) {
    circleRows    = await fetchCircles(appId, categoryIds, parentLocationId);
    fallbackLevel = 'state';
  }
  if (circleRows.length < MIN_FALLBACK) {
    circleRows    = await fetchCircles(appId, categoryIds, undefined);
    fallbackLevel = locationId ? 'india' : 'city';
  }
  const trendingCircles = await attachMemberCounts(circleRows);

  // 5. Changeleaders with fallback ladder
  let changeleaders = await fetchChangeleaders(appId, locationId);
  if (changeleaders.length < MIN_FALLBACK && parentLocationId) {
    changeleaders = await fetchChangeleaders(appId, parentLocationId);
  }
  if (changeleaders.length < MIN_FALLBACK) {
    changeleaders = await fetchChangeleaders(appId, undefined);
  }

  // 6. Featured volunteers & donors (graceful: columns may not exist pre-migration)
  let volunteers: Awaited<ReturnType<typeof fetchFeatured>> = [];
  let donors:     Awaited<ReturnType<typeof fetchFeatured>> = [];
  try {
    [volunteers, donors] = await Promise.all([
      fetchFeatured(appId, 'volunteer'),
      fetchFeatured(appId, 'donor'),
    ]);
  } catch { /* schema migration not yet applied */ }

  return NextResponse.json({
    circles:      trendingCircles,
    changeleaders,
    volunteers,
    donors,
    fallbackLevel,
    meta: { categoryId: categoryId ?? null, locationId: locationId ?? null },
  });
}
