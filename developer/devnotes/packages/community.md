---
title: "@platform/community"
section: "Packages"
order: 4
---

# @platform/community

Social features: posts, comments, likes, shares, bookmarks, **responses**, **journeys**, and **notifications**. Supports 12 post types with per-type metadata and configurable response CTAs.

**Location:** `packages/community/src/`
**Import:** `@platform/community` (client), `@platform/community/server` (actions)

## Post Types (12)

| Type | Icon | Color | CTA Label | Description |
|------|------|-------|-----------|-------------|
| knowledge | BookOpen | blue | Respond | Knowledge sharing / articles |
| story | BookMarked | purple | Respond | Personal stories |
| idea | Lightbulb | yellow | Respond | Ideas and proposals |
| event | Calendar | pink | Register | Events with date/location |
| job | Briefcase | emerald | Apply | Job listings |
| internship | GraduationCap | cyan | Apply | Internship opportunities |
| fellowship | Award | amber | Apply | Fellowship programs |
| investment | TrendingUp | green | Express Interest | Investment opportunities |
| solution | Wrench | indigo | Respond | Solutions to problems |
| learning | BookOpen | teal | Respond | Learning resources |
| problem | AlertCircle | red | Propose Solution | Problems seeking solutions |
| circle_update | Radio | orange | _(disabled)_ | Circle activity updates |

Each type has a Zod metadata schema and a `ResponseConfig` (ctaLabel, ctaVerb, responsesLabel, formTitle).

## Components (20)

| Component | Purpose |
|-----------|---------|
| `CommunityPageRoot` | Page wrapper with feed + filters |
| `PostFeed` | Infinite scroll feed |
| `PostCard` | Individual post with interactions + response count |
| `CreatePost` | Post creation form with image upload + "Enable Responses" toggle |
| `EditPostDialog` | Edit existing posts |
| `CommentSection` | Threaded comments + replies |
| `BookmarkButton` | Save/unsave posts |
| `ShareButton` | Share to other apps |
| `PostTypeFilter` | Post type selector pills |
| `PostSkeleton` | Loading skeleton for post cards |
| `DirectoryListing` | Grid layout for directory pages |
| `DirectoryCard` | Card for directory items |
| `DirectoryFilters` | Category/type filters for directories |
| `PostMetadataForm` | Per-type form fields |
| `PostMetadataDisplay` | Per-type display rendering |
| **`PostDetail`** | Full post view with responses, comments, journey timeline |
| **`ResponseFormDialog`** | Modal form for submitting responses (adapts labels per post type) |
| **`ResponsesList`** | Table/card list of responses with status management + CSV export |
| **`NotificationBell`** | Bell icon with unread count dropdown |
| **`JourneyTimeline`** | Vertical timeline of journey stage transitions + notes |

## Hooks (10 files, 12 exports)

| Hook | Args | Returns |
|------|------|---------|
| `usePosts(filter)` | type, visibility, circleId, cross-app, appId | Paginated posts with infinite scroll |
| `useMyPosts(filter)` | userId, type | User's own posts |
| `usePermissions()` | — | Allowed post types for current profile |
| `useLikedPosts()` | — | Posts the current user has liked |
| `useCommentedPosts()` | — | Posts the current user has commented on |
| `useBookmarks()` | — | Posts the current user has bookmarked |
| **`usePostDetail(postId)`** | postId | Single post with all relations |
| **`usePostResponses(filter)`** | postId, status? | Responses for a post (creator/admin only) |
| **`useHasResponded(postId)`** | postId | Boolean: has current user responded? |
| **`useNotifications()`** | — | Notifications list, unreadCount, markAsRead, markAllAsRead |
| **`useMyJourneys(stage?)`** | stage filter | User's journey-enabled posts with stage + metrics |
| **`useJourneyDetail(postId)`** | postId | Single journey with updates timeline |

## Server Actions (7 files)

| File | Actions |
|------|---------|
| `post-actions.ts` | createPostAction, updatePostAction, deletePostAction |
| `comment-actions.ts` | addCommentAction, deleteCommentAction, getUserCommentsAction |
| `like-actions.ts` | toggleLikeAction, getUserLikedPostsAction |
| `bookmark-actions.ts` | toggleBookmarkAction |
| `share-actions.ts` | sharePostAction |
| **`response-actions.ts`** | submitResponseAction, updateResponseStatusAction, deleteResponseAction, getPostResponsesAction, getAllResponsesAction, exportResponsesCsvAction |
| **`journey-actions.ts`** | convertToJourneyAction, updateJourneyStageAction, addJourneyUpdateAction |

## Response System

Any post type can collect responses when `responsesEnabled` is true. Each post type has a `ResponseConfig` that controls:

- **ctaLabel**: Button text shown to visitors ("Register", "Apply", "Respond", etc.)
- **ctaVerb**: Submit button text ("Register", "Apply", "Submit")
- **responsesLabel**: Plural noun for the collection ("Registrations", "Applications", "Responses")
- **formTitle**: Dialog title ("Register for this Event", "Apply for this Job")

Responses are free (no credits). Guest responses allowed (userId nullable). Duplicate prevention via UNIQUE(post_id, email). Rate limit: 5 responses per email per hour.

**DB table:** `post_responses` — id, postId, userId?, appId, name, email, phone?, message?, responseData (JSONB), status (pending/confirmed/cancelled), timestamps.

## Journey System

Any post can be converted into a journey from the "My Posts" dashboard page. A journey tracks lifecycle stages: **draft → active → in_progress → completed → archived**. Each stage change is recorded with a note in `journey_updates`.

**DB tables:** `post_journeys` (one per post, tracks current stage), `journey_updates` (timeline of stage changes + notes).

**Dashboard:** "My Journeys" page (`/dashboard/my-journeys`) shows all journey posts with stage badges, response counts, and stage-change controls.

## Notifications

In-app notifications via `notifications` table. Currently triggered by:
- New response on a post → notifies post creator
- Journey stage change → notifies journey owner

`NotificationBell` component polls every 30s and shows unread count badge.

## Permissions System

1. `post_type_permissions` table maps profile types to allowed post types
2. `canCreatePostType(profileTypeSlug, postType)` checks the table
3. Per-app config also restricts via `allowedPostTypes` in community feature config
4. Both checks must pass for a user to create a post of a given type
