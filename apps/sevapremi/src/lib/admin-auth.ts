import { createClient } from '@supabase/supabase-js';
import { db, eq, globalProfiles } from '@platform/db/server';

const BOOTSTRAP_ADMIN_EMAIL = process.env.SUPERADMIN_BOOTSTRAP_EMAIL?.trim() || null;

export async function verifyAdmin(
  request: Request,
): Promise<{ userId: string; email: string } | null> {
  const token = request.headers.get('Authorization')?.replace('Bearer ', '');
  if (!token) return null;

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  );

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser(token);

  if (error || !user) return null;

  const [profile] = await db
    .select({
      id: globalProfiles.id,
      email: globalProfiles.email,
      isAdmin: globalProfiles.isAdmin,
    })
    .from(globalProfiles)
    .where(eq(globalProfiles.id, user.id))
    .limit(1);

  if (!profile) return null;

  if (BOOTSTRAP_ADMIN_EMAIL && profile.email === BOOTSTRAP_ADMIN_EMAIL && !profile.isAdmin) {
    await db
      .update(globalProfiles)
      .set({ isAdmin: true, updatedAt: new Date() })
      .where(eq(globalProfiles.id, user.id));

    return { userId: user.id, email: profile.email };
  }

  if (!profile.isAdmin) return null;

  return { userId: user.id, email: profile.email };
}
