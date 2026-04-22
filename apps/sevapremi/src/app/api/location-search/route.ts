import { NextRequest, NextResponse } from 'next/server';
import { db, locations, ilike, eq, and, or } from '@platform/db/server';

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get('q')?.trim() ?? '';

  if (q.length < 2) {
    return NextResponse.json({ results: [] });
  }

  try {
    const rows = await db
      .select({
        id: locations.id,
        name: locations.name,
        nameHi: locations.nameHi,
        code: locations.code,
        type: locations.type,
        slug: locations.slug,
        parentId: locations.parentId,
      })
      .from(locations)
      .where(
        and(
          ilike(locations.name, `%${q}%`),
          or(
            eq(locations.type, 'city'),
            eq(locations.type, 'town'),
            eq(locations.type, 'village'),
            eq(locations.type, 'district'),
            eq(locations.type, 'state'),
            eq(locations.type, 'municipal_corp'),
          ),
        ),
      )
      .limit(10);

    if (rows.length === 0) return NextResponse.json({ results: [] });

    // Batch-fetch parent names
    const parentIds = [...new Set(rows.map((r) => r.parentId).filter(Boolean))] as string[];
    const parentMap = new Map<string, string>();

    if (parentIds.length > 0) {
      const parents = await db
        .select({ id: locations.id, name: locations.name })
        .from(locations)
        .where(
          or(...parentIds.map((id) => eq(locations.id, id))),
        );
      for (const p of parents) parentMap.set(p.id, p.name);
    }

    const results = rows.map((r) => ({
      id: r.id,
      name: r.name,
      nameHi: r.nameHi,
      code: r.code,
      type: r.type,
      slug: r.slug,
      parentName: r.parentId ? (parentMap.get(r.parentId) ?? null) : null,
    }));

    return NextResponse.json({ results });
  } catch {
    return NextResponse.json({ results: [] });
  }
}
