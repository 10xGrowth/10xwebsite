// URL builders for all SevaPremi entities.
// Single source of truth — import from @platform/ui everywhere.
// See apps/sevapremi/docs/url-map.md for the full reference.

type WithPublicId = { slug?: string | null; publicId?: string | null; id: string }

function token(slug: string | null | undefined, publicId: string | null | undefined, fallbackId: string): string {
  if (slug && publicId) return `${slug}-${publicId}`
  if (publicId) return publicId
  return fallbackId // legacy UUID fallback during migration
}

// /circles/waste-warriors-a3f9k2q8
export function circleUrl(circle: WithPublicId, section?: 'milestones' | 'members' | 'posts' | 'tasks' | 'impact' | 'settings' | 'renew' | 'cycles'): string {
  const base = `/circles/${token(circle.slug, circle.publicId, circle.id)}`
  return section ? `${base}/${section}` : base
}

// /community/monthly-update-p7k3n9m2
export function postUrl(post: WithPublicId): string {
  return `/community/${token(post.slug, post.publicId, post.id)}`
}

// /u/ajay-x8f2p4r6
export function userUrl(user: { fullName?: string | null; publicId?: string | null; id: string }, tab?: 'circles' | 'posts' | 'impact'): string {
  const handle = user.fullName
    ? user.fullName.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')
    : 'user'
  const base = `/u/${handle}-${user.publicId ?? user.id}`
  return tab ? `${base}/${tab}` : base
}

// /causes/waste-management
// /causes/waste-management/in/karnataka/bengaluru
export function causeUrl(causeSlug: string, ...locationSlugs: string[]): string {
  const base = `/causes/${causeSlug}`
  if (locationSlugs.length === 0) return base
  return `${base}/in/${locationSlugs.join('/')}`
}

// /in/karnataka/bengaluru/koramangala
export function locationUrl(...slugs: string[]): string {
  return `/in/${slugs.join('/')}`
}

// /for/volunteer
export function profileTypeUrl(slug: string): string {
  return `/for/${slug}`
}
