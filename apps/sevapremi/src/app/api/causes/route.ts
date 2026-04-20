import { NextResponse } from 'next/server';
import { db, categories, circles, apps, eq, and, isNotNull, count } from '@platform/db/server';
import { appConfig } from '@/config';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const [app] = await db.select({ id: apps.id })
      .from(apps)
      .where(eq(apps.slug, appConfig.slug))
      .limit(1);

    if (!app) return NextResponse.json({ sectors: [] });

    const allCats = await db
      .select()
      .from(categories)
      .where(eq(categories.isActive, true))
      .orderBy(categories.sortOrder);

    const roots  = allCats.filter(c => c.level === 0);
    const level1 = allCats.filter(c => c.level === 1);
    const level2 = allCats.filter(c => c.level === 2);

    const circleCounts = await db
      .select({ categoryId: circles.primaryCategoryId, cnt: count() })
      .from(circles)
      .where(and(eq(circles.appId, app.id), isNotNull(circles.primaryCategoryId)))
      .groupBy(circles.primaryCategoryId);

    const countByCategory = new Map(circleCounts.map(r => [r.categoryId!, Number(r.cnt)]));

    const sectors = roots.map(root => {
      const causes = level1
        .filter(c => c.parentId === root.id)
        .map(cause => {
          const subProblems = level2.filter(sp => sp.parentId === cause.id);
          const directCount = countByCategory.get(cause.id) ?? 0;
          const subCount = subProblems.reduce((s, sp) => s + (countByCategory.get(sp.id) ?? 0), 0);
          return {
            id: cause.id,
            slug: cause.slug,
            label: cause.label,
            labelHi: cause.labelHi,
            color: cause.color ?? root.color,
            icon: cause.icon ?? root.icon,
            level: cause.level,
            subProblemsCount: subProblems.length,
            circleCount: directCount + subCount,
          };
        });

      const sectorCount = causes.reduce((s, c) => s + c.circleCount, 0)
        + (countByCategory.get(root.id) ?? 0);

      return {
        id: root.id,
        slug: root.slug,
        label: root.label,
        labelHi: root.labelHi,
        icon: root.icon,
        color: root.color,
        circleCount: sectorCount,
        causes,
      };
    });

    return NextResponse.json({ sectors });
  } catch (err) {
    console.error('[/api/causes]', err);
    return NextResponse.json({ sectors: [] }, { status: 500 });
  }
}
