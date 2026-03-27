---
title: "@platform/community"
section: "Packages"
order: 4
---

# @platform/community

Social features: posts, comments, likes, shares, bookmarks. Supports 12 post types with per-type metadata.

**Location:** `packages/community/src/`
**Import:** `@platform/community` (client), `@platform/community/server` (actions)

## Post Types (12)

| Type | Icon | Color | Description |
|------|------|-------|-------------|
| knowledge | BookOpen | blue | Knowledge sharing / articles |
| story | FileText | purple | Personal stories |
| idea | Lightbulb | yellow | Ideas and proposals |
| event | Calendar | green | Events with date/location |
| job | Briefcase | indigo | Job listings |
| internship | GraduationCap | teal | Internship opportunities |
| fellowship | Award | amber | Fellowship programs |
| investment | TrendingUp | emerald | Investment opportunities |
| solution | CheckCircle | green | Solutions to problems |
| learning | BookMarked | blue | Learning resources |
| problem | AlertTriangle | red | Problems seeking solutions |
| circle_update | Radio | orange | Circle activity updates |

Each type has a Zod metadata schema (e.g., job has company, role, location, salary).

## Components (14)

| Component | Purpose |
|-----------|---------|
| `CommunityPageRoot` | Page wrapper with feed + filters |
| `PostFeed` | Infinite scroll feed |
| `PostCard` | Individual post with interactions |
| `CreatePost` | Post creation form with image upload |
| `EditPostDialog` | Edit existing posts |
| `CommentSection` | Threaded comments + replies |
| `BookmarkButton` | Save/unsave posts |
| `ShareButton` | Share to other apps |
| `PostTypeFilter` | Post type selector pills |
| `DirectoryListing` | Grid layout for directory pages |
| `DirectoryCard` | Card for directory items |
| `DirectoryFilters` | Category/type filters for directories |
| `PostMetadataForm` | Per-type form fields |
| `PostMetadataDisplay` | Per-type display rendering |

## Hooks (3)

| Hook | Args | Returns |
|------|------|---------|
| `usePosts(filter)` | type, visibility, circleId, cross-app, appId | Paginated posts with infinite scroll |
| `useMyPosts(filter)` | userId, type | User's own posts |
| `usePermissions()` | — | Allowed post types for current profile |

## Server Actions (5 files)

| File | Actions |
|------|---------|
| `post-actions.ts` | createPostAction, updatePostAction, deletePostAction |
| `comment-actions.ts` | addCommentAction, deleteCommentAction |
| `like-actions.ts` | toggleLikeAction |
| `bookmark-actions.ts` | toggleBookmarkAction |
| `share-actions.ts` | toggleShareAction |

## Permissions System

1. `post_type_permissions` table maps profile types to allowed post types
2. `canCreatePostType(profileTypeSlug, postType)` checks the table
3. Per-app config also restricts via `allowedPostTypes` in community feature config
4. Both checks must pass for a user to create a post of a given type
