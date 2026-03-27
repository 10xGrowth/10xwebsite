---
title: "Release 2026-03-27"
status: "draft"
created: "2026-03-27"
released: ""
version: "2026-03-27"
commits: 0
contributors: []
apps: "10xgrowth, sasarjan"
packages: "@platform/db, @platform/community, @platform/ui"
---

## Summary
Major update to the Community infrastructure, enabling multiple image uploads per post via a swipeable Carousel interface. This release also streamlines the Dashboard navigation for the 10xGrowth app, consolidating user actions into a unified "My Activity" view.

## Changes
[FE] Streamlined Dashboard navigation for 10xGrowth, conditionally showing "My Activity" rather than multiple tabs, while preserving the full menu structure for Sasarjan.
[FE] Upgraded `CreatePost` and `EditPostDialog` to support multi-file selection (up to 10), preview grids, and dynamic image removal options before finalizing posts.
[FE] Implemented a premium Shadcn Carousel component in `PostCard` to automatically render swipeable galleries for posts with >1 image.
[BE] Expanded the database schema by adding an `imageUrls` (`jsonb` array) column to the `posts` table.
[BE] Fixed data propagation by updating response mapping logic across all Community hooks (`use-posts`, `use-my-posts`) and Server Actions (`like-actions`, `bookmark-actions`, `comment-actions`).
[BE] Refactored uploading logic to handle concurrent, multi-image streams to Supabase Storage before creating or editing a database record.
[TECH] Maintained strict backward compatibility for older, single-image Community posts by preserving the original `imageUrl` fallbacks.

## Notes

Testing: The multi-image payload propagation and carousel UI have been successfully validated across all activity scopes (Main Feed, My Posts, Liked, Bookmarked, and Commented threads).

Deployment: You must ensure `pnpm db:push` has been executed on the production environment to insert the new `image_urls` column prior to deploying the frontend builds.

Future Integration: In preparation for our next focus area, a technical research blueprint has been drafted for the upcoming Chatbot enhancements (Streaming LLM responses, Chat History Database integration, and Robust API key management).
