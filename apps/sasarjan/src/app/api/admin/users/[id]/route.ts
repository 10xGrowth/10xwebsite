import { NextResponse } from 'next/server';
import { db, globalProfiles } from '@platform/db/server';
import { verifyAdmin } from '@/lib/admin-auth';
import { eq } from 'drizzle-orm';

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const admin = await verifyAdmin(request);
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });

  const { id } = await params;
  const { isAdmin } = await request.json();

  // Prevent self-demotion
  if (admin.userId === id && isAdmin === false) {
    return NextResponse.json({ error: 'Cannot remove your own admin access' }, { status: 400 });
  }

  const [updated] = await db
    .update(globalProfiles)
    .set({ isAdmin: Boolean(isAdmin) })
    .where(eq(globalProfiles.id, id))
    .returning({ id: globalProfiles.id, fullName: globalProfiles.fullName, isAdmin: globalProfiles.isAdmin });

  if (!updated) return NextResponse.json({ error: 'User not found' }, { status: 404 });

  return NextResponse.json({ success: true, user: updated });
}
