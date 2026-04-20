import { NextRequest, NextResponse } from 'next/server';
import { db, categories, circles, apps, eq, and, isNotNull, inArray, count } from '@platform/db/server';
import { appConfig } from '@/config';

export const dynamic = 'force-dynamic';

export async function GET(_: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  try {
    const [cause] = await db
      .select()
      .from(categories)
      .where(eq(categories.slug, slug))
      .limit(1);

    if (!cause) return NextResponse.json({ error: 'Not found' }, { status: 404 });

    const [app] = await db.select({ id: apps.id })
      .from(apps)
      .where(eq(apps.slug, appConfig.slug))
      .limit(1);

    // Resolve parent (sector) for L1 causes
    let sector = null;
    if (cause.level >= 1 && cause.parentId) {
      const [parent] = await db.select().from(categories)
        .where(eq(categories.id, cause.parentId))
        .limit(1);
      sector = parent ?? null;
    }

    // Children at next level (sub-problems)
    const subProblems = await db
      .select()
      .from(categories)
      .where(and(eq(categories.parentId, cause.id), eq(categories.isActive, true)))
      .orderBy(categories.sortOrder);

    // Collect all category IDs whose circles belong to this cause page
    const causeIds: string[] = [cause.id, ...subProblems.map(sp => sp.id)];

    // For L0 sectors, also collect all L1 + their L2 descendants
    if (cause.level === 0) {
      const l1Cats = await db.select({ id: categories.id })
        .from(categories)
        .where(eq(categories.parentId, cause.id));
      for (const l1 of l1Cats) {
        causeIds.push(l1.id);
        const l2Cats = await db.select({ id: categories.id })
          .from(categories)
          .where(eq(categories.parentId, l1.id));
        causeIds.push(...l2Cats.map(c => c.id));
      }
    }

    if (!app) {
      return NextResponse.json({ cause, sector, subProblems, circles: [], totalCircles: 0 });
    }

    const circleRows = await db
      .select({
        id: circles.id,
        slug: circles.slug,
        publicId: circles.publicId,
        title: circles.title,
        description: circles.description,
        status: circles.status,
        location: circles.location,
        state: circles.state,
        city: circles.city,
        imageUrl: circles.imageUrl,
        targetMembers: circles.targetMembers,
        primaryCategoryId: circles.primaryCategoryId,
        createdAt: circles.createdAt,
      })
      .from(circles)
      .where(and(
        eq(circles.appId, app.id),
        inArray(circles.primaryCategoryId, causeIds),
      ))
      .orderBy(circles.createdAt)
      .limit(24);

    // Circle counts per sub-problem
    const subCounts = subProblems.length > 0
      ? await db
          .select({ categoryId: circles.primaryCategoryId, cnt: count() })
          .from(circles)
          .where(and(
            eq(circles.appId, app.id),
            inArray(circles.primaryCategoryId, subProblems.map(sp => sp.id)),
          ))
          .groupBy(circles.primaryCategoryId)
      : [];

    const countBySubProblem = new Map(subCounts.map(r => [r.categoryId!, Number(r.cnt)]));

    return NextResponse.json({
      cause: {
        id: cause.id,
        slug: cause.slug,
        label: cause.label,
        labelHi: cause.labelHi,
        icon: cause.icon ?? sector?.icon,
        color: cause.color ?? sector?.color,
        level: cause.level,
      },
      sector,
      subProblems: subProblems.map(sp => ({
        id: sp.id,
        slug: sp.slug,
        label: sp.label,
        labelHi: sp.labelHi,
        circleCount: countBySubProblem.get(sp.id) ?? 0,
      })),
      circles: circleRows,
      totalCircles: circleRows.length,
    });
  } catch (err) {
    console.error('[/api/causes/[slug]]', err);
    return NextResponse.json({ error: 'Internal error' }, { status: 500 });
  }
}
