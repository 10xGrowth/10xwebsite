import { NextRequest, NextResponse } from 'next/server';
import { db, locations, ilike, eq, and, or } from '@platform/db/server';

interface NominatimAddress {
  suburb?: string;
  neighbourhood?: string;
  city_district?: string;
  city?: string;
  town?: string;
  village?: string;
  hamlet?: string;
  residential?: string;
  county?: string;
  district?: string;
  state_district?: string;
  state?: string;
  postcode?: string;
  country_code?: string;
}

type LocationRow = {
  id: string;
  name: string;
  nameHi: string | null;
  code: string | null;
  type: string;
  slug: string | null;
};

const COLS = {
  id: locations.id,
  name: locations.name,
  nameHi: locations.nameHi,
  code: locations.code,
  type: locations.type,
  slug: locations.slug,
};

// Nominatim uses "Jammu and Kashmir"; our DB has "Jammu & Kashmir", etc.
function normalizeStateName(name: string): string {
  return name.replace(/ and /gi, ' & ').replace(/Orissa/i, 'Odisha');
}

async function findByName(
  name: string,
  type: string | null,
  parentId: string | null,
): Promise<LocationRow | null> {
  const rows = await db
    .select(COLS)
    .from(locations)
    .where(
      and(
        ilike(locations.name, `%${name}%`),
        type ? eq(locations.type, type) : undefined,
        parentId ? eq(locations.parentId, parentId) : undefined,
      ),
    )
    .limit(1);
  return rows[0] ?? null;
}

// For city/town/village: search any urban type under the given state
async function findCity(name: string, stateId: string): Promise<LocationRow | null> {
  const rows = await db
    .select(COLS)
    .from(locations)
    .where(
      and(
        ilike(locations.name, `%${name}%`),
        eq(locations.parentId, stateId),
        or(
          eq(locations.type, 'city'),
          eq(locations.type, 'town'),
          eq(locations.type, 'village'),
        ),
      ),
    )
    .limit(1);
  return rows[0] ?? null;
}

// Auto-insert a city/town/village from Nominatim data when not seeded.
// slug: null avoids the unique(slug, parentId) constraint — PostgreSQL treats NULLs as distinct.
async function findOrCreateCity(
  name: string,
  stateId: string,
  locType: 'city' | 'town' | 'village',
  lat: string,
  lng: string,
): Promise<LocationRow> {
  const existing = await findCity(name, stateId);
  if (existing) return existing;

  const [inserted] = await db
    .insert(locations)
    .values({
      parentId: stateId,
      type: locType,
      name,
      slug: null,
      lat,
      lng,
    })
    .returning(COLS);
  return inserted;
}

export async function GET(req: NextRequest) {
  const lat = parseFloat(req.nextUrl.searchParams.get('lat') ?? '');
  const lng = parseFloat(req.nextUrl.searchParams.get('lng') ?? '');

  if (isNaN(lat) || isNaN(lng) || lat < -90 || lat > 90 || lng < -180 || lng > 180) {
    return NextResponse.json({ error: 'Invalid coordinates' }, { status: 400 });
  }

  try {
    const nomRes = await fetch(
      `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json&addressdetails=1`,
      {
        headers: { 'User-Agent': 'SevaPremi/1.0 (sevapremi.com)' },
        next: { revalidate: 86400 },
      },
    );

    if (!nomRes.ok) return NextResponse.json({ resolved: null, candidates: [] });

    const nom = await nomRes.json();
    const addr: NominatimAddress = nom.address ?? {};

    if (addr.country_code !== 'in') {
      return NextResponse.json({ resolved: null, candidates: [], reason: 'outside_india' });
    }

    if (!addr.state) return NextResponse.json({ resolved: null, candidates: [] });

    // ── 1. State ─────────────────────────────────────────────────────────────
    const stateRow = await findByName(normalizeStateName(addr.state), 'state', null);
    if (!stateRow) return NextResponse.json({ resolved: null, candidates: [] });

    // ── 2. District ───────────────────────────────────────────────────────────
    const districtName = addr.district ?? addr.county ?? addr.state_district;
    const districtRow = districtName
      ? await findByName(districtName, 'district', stateRow.id)
      : null;

    // ── 3. City / town / village — auto-create if not seeded ──────────────────
    // Fallback chain: precise → neighbourhood → district-level name
    // addr.state_district is typically the district name (e.g. "Nashik") — useful for rural areas
    const cityName = addr.city ?? addr.town ?? addr.village ?? addr.hamlet
      ?? addr.residential ?? addr.state_district;
    const addrLocType: 'city' | 'town' | 'village' =
      addr.city ? 'city' : addr.town ? 'town' : 'village';
    const cityRow =
      cityName
        ? await findOrCreateCity(cityName, stateRow.id, addrLocType, String(nom.lat), String(nom.lon))
        : null;

    // ── 4. Ward / suburb (under city) ────────────────────────────────────────
    const suburbName = addr.suburb ?? addr.neighbourhood ?? addr.city_district;
    const wardRow =
      suburbName && cityRow
        ? await findByName(suburbName, 'ward', cityRow.id)
        : null;

    // Best match = most specific found
    const best = wardRow ?? cityRow ?? districtRow ?? stateRow;
    const parentRow = wardRow ? cityRow : cityRow ? null : districtRow ? null : null;

    function toOption(row: LocationRow, parent: LocationRow | null) {
      return { ...row, parentName: parent?.name ?? (row.id !== stateRow!.id ? stateRow!.name : null) };
    }

    const resolved = toOption(best, parentRow);
    const candidates = [wardRow, cityRow, districtRow, stateRow]
      .filter(Boolean)
      .map((r) => toOption(r!, r === wardRow ? cityRow : null));

    return NextResponse.json({
      lat,
      lng,
      nominatim: { display_name: nom.display_name, address: addr },
      resolved,
      candidates,
    });
  } catch {
    return NextResponse.json({ error: 'Reverse geocoding failed' }, { status: 500 });
  }
}
