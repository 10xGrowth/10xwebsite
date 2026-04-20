import { NextRequest, NextResponse } from 'next/server';
import { db, locations, ilike } from '@platform/db/server';

export async function GET(_: NextRequest, { params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;

  if (!/^\d{6}$/.test(code)) {
    return NextResponse.json({ error: 'Invalid pincode' }, { status: 400 });
  }

  try {
    const res = await fetch(`https://api.postalpincode.in/pincode/${code}`, {
      next: { revalidate: 86400 }, // cache 24h — India Post data rarely changes
    });

    if (!res.ok) return NextResponse.json({ results: [] });

    const json = await res.json();
    if (!json?.[0] || json[0].Status !== 'Success') {
      return NextResponse.json({ results: [] });
    }

    const offices: Array<{ Name: string; District: string; State: string }> = json[0].PostOffice ?? [];
    if (offices.length === 0) return NextResponse.json({ results: [] });

    const { District, State } = offices[0];

    // Find matching locations in our DB by district name
    const rows = await db
      .select({
        id: locations.id,
        name: locations.name,
        nameHi: locations.nameHi,
        code: locations.code,
        type: locations.type,
        slug: locations.slug,
      })
      .from(locations)
      .where(ilike(locations.name, `%${District}%`))
      .limit(6);

    return NextResponse.json({
      pincode: code,
      district: District,
      state: State,
      offices: offices.slice(0, 3).map((o) => o.Name),
      results: rows.map((r: typeof rows[number]) => ({ ...r, parentName: State })),
    });
  } catch {
    return NextResponse.json({ error: 'Failed to resolve pincode' }, { status: 500 });
  }
}
