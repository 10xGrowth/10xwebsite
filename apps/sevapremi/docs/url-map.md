# SevaPremi URL Map

Canonical reference for every public and private URL in SevaPremi. Keep this file in sync with route implementation.

## Conventions

| Rule | Detail |
|---|---|
| Path case | lowercase, hyphen-separated |
| Slug+ID separator | trailing hyphen: `slug-publicid` (e.g. `waste-warriors-a3f9k2q8`) |
| Public ID | 8-char base62, random, separate column from UUID |
| Trailing slash | never |
| Country prefix | `/in/` for India from day one — future-proofs international |
| Redirects | if slug portion of `slug-id` is stale, 301 → canonical |
| Canonical page = single entity | cross-entity views use query params by default |
| Nested paths reserved | only for 3 blessed combos (cause × location, user × entity type, circle × section) |

## Entity ID patterns

| Entity | URL token | Example | Why |
|---|---|---|---|
| Cause (category) | plain slug | `waste-management` | Curated taxonomy, globally unique, stable |
| Location | hierarchical slug | `in/karnataka/bengaluru/koramangala` | Unique per parent, hierarchy visible |
| Circle | `slug-pubid` | `waste-warriors-a3f9k2q8` | User-generated, renames common |
| Post | `slug-pubid` | `monthly-update-p7k3n9m2` | Titles get edited |
| User profile | `handle-pubid` | `ajay-x8f2p4r6` | Handle may change |
| Profile type | plain slug | `volunteer` | Fixed enum |
| Changemaker interview | `handle` (existing) | `ajay-sanghani` | Keep current system |

## Public routes

### Landing & marketing
```
/                                   Home
/about
/how-it-works
/for/volunteers                     Profile-type landing
/for/donors
/for/changeleaders
/for/well-wishers
```

### Causes (meta-problem discovery)
```
/causes                             All L1 causes
/causes/[cause-slug]                Cause detail — shows circles at this + descendant levels
/causes/[cause-slug]/virtual        Virtual/non-local circles only
/causes/[cause-slug]/in/[country]                           Cause × country
/causes/[cause-slug]/in/[country]/[state]                   Cause × state
/causes/[cause-slug]/in/[country]/[state]/[city]            Cause × city
/causes/[cause-slug]/in/[country]/[state]/[city]/[locality] Cause × neighborhood
```
Cause pages at L2/L3 use the same pattern — the slug is unique; breadcrumbs show hierarchy from `parent_id`.

### Locations (geo-first discovery)
```
/in                                 India landing
/in/[state]                         State page
/in/[state]/[city]                  City page
/in/[state]/[city]/[locality]       Locality page
```
Each location page lists circles active there, filterable by cause via `?cause=waste-management`.

### Circles
```
/circles                            Browse all (with filters)
/circles/new                        Create flow
/circles/[slug-id]                  Detail
/circles/[slug-id]/milestones
/circles/[slug-id]/members
/circles/[slug-id]/posts
/circles/[slug-id]/tasks            Phase B
/circles/[slug-id]/impact
/circles/[slug-id]/settings         Admin only
/circles/[slug-id]/renew            Cycle renewal flow — creates next circle with parent_circle_id link
/circles/[slug-id]/cycles           Cycle history (past + current + renewed)
```

### Posts / community
```
/community                          Feed (existing)
/community/[slug-id]                Post detail
/posts/new                          Create
```

### Users
```
/u/[handle-id]                      Public profile
/u/[handle-id]/circles              Circles they're in
/u/[handle-id]/posts                Their posts
/u/[handle-id]/impact               Their contribution footprint
```

### Changemakers (existing, keep)
```
/changemakers
/changemakers/[handle]
```

### Auth
```
/login
/signup
/forgot-password
/reset-password
/verify-email
```

## Private routes (dashboard)

```
/dashboard                          Overview
/dashboard/my-circles               Circles I lead or belong to
/dashboard/my-posts
/dashboard/my-tasks                 Phase B
/dashboard/notifications
/dashboard/activity
/dashboard/billing
/dashboard/settings
/dashboard/admin                    Admins only
```

## Query param conventions

Reserve these names so filtering composes consistently:

| Param | Used on | Example |
|---|---|---|
| `?cause=` | location pages | `/in/karnataka/bengaluru?cause=waste-management` |
| `?location=` | cause pages | `/causes/waste-management?location=in/karnataka/bengaluru` |
| `?level=` | cause browse | `/causes?level=1` (only L1 causes) |
| `?profile-type=` | circles, causes | `/circles?profile-type=volunteer` |
| `?lifecycle=` | circles | `/circles?lifecycle=active` |
| `?scope=` | circles, causes | `?scope=virtual` or `?scope=local` |
| `?tab=` | detail pages | `/u/ajay-x8f2?tab=posts` |
| `?cycle=` | circles | `?cycle=current` vs `?cycle=past` |
| `?sort=` | lists | `?sort=recent\|active\|impact` |
| `?q=` | search | `/search?q=composting` |

## API routes

Canonical resource shape under `/api/`:

```
GET    /api/causes                          List (tree)
GET    /api/causes/[slug]
GET    /api/causes/[slug]/circles           Tree-walked

GET    /api/locations                       Tree
GET    /api/locations/[path*]               e.g. /api/locations/in/karnataka/bengaluru
GET    /api/locations/[path*]/circles

GET    /api/circles                         List with filter params
POST   /api/circles
GET    /api/circles/[pubid]
PATCH  /api/circles/[pubid]
POST   /api/circles/[pubid]/join
POST   /api/circles/[pubid]/leave
POST   /api/circles/[pubid]/renew           → creates child circle
GET    /api/circles/[pubid]/members
GET    /api/circles/[pubid]/milestones
POST   /api/circles/[pubid]/milestones
GET    /api/circles/[pubid]/tasks           Phase B
POST   /api/circles/[pubid]/tasks           Phase B

GET    /api/posts
POST   /api/posts
GET    /api/posts/[pubid]

GET    /api/users/[pubid]
GET    /api/users/me

POST   /api/donations
POST   /api/wallet/topup

GET    /api/search?q=
```

Internal IDs (UUID) stay in the request/response bodies. URL tokens (`pubid`, slugs) are the public interface.

## Migration from current URLs

| Today | Target | Action |
|---|---|---|
| `/circles/[id]` (UUID) | `/circles/[slug-pubid]` | Add `public_id` column; support both during transition; 301 old |
| `/community/[id]` | `/community/[slug-pubid]` | Same |
| `/locality/[slug]` | `/in/[state]/[city]/[locality]` | Redirect `/locality/koramangala` → `/in/karnataka/bengaluru/koramangala` |
| `/profile/[userId]` | `/u/[handle-pubid]` | Add handle/pubid; redirect |
| `/changemakers/[handle]` | keep as-is | No change |
| `/dashboard/*` | keep as-is | No change |

## Three nested-path combos (the only ones)

To keep the route tree manageable, commit to these and use query params for everything else:

1. **Cause × location** — `/causes/[cause]/in/[country]/[state]/[city]` (SEO-critical; canonical discovery combo)
2. **User × entity type** — `/u/[handle-id]/{circles,posts,impact}` (profile tabs that deserve URLs)
3. **Circle × section** — `/circles/[slug-id]/{milestones,members,posts,tasks,impact,renew,cycles}` (already the pattern)

Every other cross-cut goes through query params.
