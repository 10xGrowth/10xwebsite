---
title: "@platform/interviews"
section: "Packages"
order: 8
---

# @platform/interviews

Changemaker interview profiles with multimedia storytelling, public AMA, and invite flows. Used by SevaPremi.

**Location:** `packages/interviews/src/`
**Import:** `@platform/interviews` (client), `@platform/interviews/server` (actions)

## Section Kinds (8)

| Kind | Purpose |
|------|---------|
| `past` | Background, journey, formative experiences |
| `present` | Current work and focus |
| `future` | Vision, goals, what's next |
| `support_requested` | What the changemaker needs |
| `support_offered` | What they can offer others |
| `links` | External links (managed by LinksEditor) |
| `ama` | Public Ask Me Anything board |
| `custom` | Freeform sections |

## Components (21)

### Public View

| Component | Purpose |
|-----------|---------|
| `InterviewView` | Page shell: header + sticky nav + section panels |
| `InterviewHeader` | Name, tagline, photo, location, focus areas, featured badge |
| `TimelineNav` | Sticky left-rail nav with IntersectionObserver active highlighting |
| `SectionPanel` | Renders one section + entries. Delegates to AMAPanel or LinksList for special kinds |
| `EntryCard` | Expandable card (title, body, dates, media, links) |
| `MediaPlayer` | Handles image/video/audio/embed. iframe for YouTube/Vimeo embeds |
| `InterviewFeed` | Filterable grid of public interviews, sorted featured-first |
| `InterviewCard` | Feed card with featured badge, focus areas, location |

### AMA

| Component | Purpose |
|-----------|---------|
| `AMAPanel` | AMA section shell with question list and ask form |
| `AskQuestionForm` | Login-gated, 500-char limit question submission |
| `QuestionCard` | Shows question + upvotes + answer. Owner can reply/hide |
| `UpvoteButton` | Toggles upvote via useTransition |

### Editor

| Component | Purpose |
|-----------|---------|
| `InterviewEditor` | Dashboard root: publish toggle, preview link, sub-editors |
| `OnboardingWizard` | First-run: name/tagline/location/focus areas → creates interview + seeds sections |
| `HeaderEditor` | Edit all header fields (name, tagline, photo, video, location, focus areas) |
| `SectionEditor` | List sections, add/reorder entries within a section |
| `EntryEditor` | Edit entry: title, body (markdown), kind, start/end dates, media |
| `MediaUploader` | Upload to Supabase OR embed URL (YouTube/Vimeo) |
| `LinksEditor` | Add/remove interview-level external links |

### Invite

| Component | Purpose |
|-----------|---------|
| `InviteModal` | Dialog: email + optional name/note → creates invite token, fires email via `/api/interviews/invites/send` |
| `AcceptInviteView` | Redirects to login if not authenticated. Calls `acceptInviteAction` on confirm |

## Hooks (5)

| Hook | Args | Returns |
|------|------|---------|
| `useInterviewByHandle(handle)` | `handle: string \| undefined` | `MappedInterview` with nested sections/entries/media/links |
| `useMyInterview()` | — | Owner's own `MappedInterview` (any visibility) |
| `useInterviewsFeed(filter)` | `InterviewsFeedFilter` | `FeedInterview[]` sorted featured-first |
| `useAmaQuestions(interviewId)` | `interviewId: string \| undefined` | `AmaQuestion[]` with Realtime subscription |
| `useMyInvites()` | — | `MyInvite[]` for the logged-in inviter |

`useAmaQuestions` subscribes to Supabase Realtime channel `interview_ama:<interviewId>` on three tables (questions, answers, upvotes) and invalidates its query key on any change.

## Server Actions (7 files)

| File | Actions |
|------|---------|
| `interview-actions.ts` | createInterviewAction (auto-seeds DEFAULT_SECTIONS), updateInterviewAction, publishInterviewAction, unpublishInterviewAction, toggleFeaturedAction (admin-gated) |
| `section-actions.ts` | createSectionAction, updateSectionAction, deleteSectionAction, reorderSectionsAction |
| `entry-actions.ts` | createEntryAction, updateEntryAction, deleteEntryAction, reorderEntriesAction |
| `media-actions.ts` | createMediaAction, deleteMediaAction, createLinkAction, deleteLinkAction |
| `ama-actions.ts` | askQuestionAction, answerQuestionAction (upsert per question), toggleUpvoteAction, hideQuestionAction |
| `invite-actions.ts` | createInviteAction (crypto token, TTL), acceptInviteAction (creates draft + seeds sections), revokeInviteAction |
| `version-actions.ts` | snapshotInterviewAction — snapshots full tree (header + sections + entries + media + links) to `interview_versions` before mutations |

## Lib Utilities

| File | Exports |
|------|---------|
| `lib/section-kinds.ts` | `DEFAULT_SECTIONS` — 7 default section definitions seeded on new interviews |
| `lib/handle.ts` | `slugifyHandle(name)`, `resolveUniqueHandle(name)` — collision-resolving slug generation |
| `lib/media.ts` | `uploadInterviewMedia(userId, file)` — uploads to `changemaker-media` bucket. `parseEmbedUrl(url)` — detects YouTube/Vimeo and returns embed URL |

## Architecture Notes

- **One interview per user** — `user_id` is UNIQUE on `changemaker_interviews`
- **Version history** — every `update*Action` calls `snapshotInterviewAction` first; full interview tree stored as JSONB in `interview_versions`. No restore UI in Phase 1.
- **Media** — short clips go to Supabase Storage (`changemaker-media` bucket). Long video uses external embed URLs (YouTube/Vimeo parsed by `parseEmbedUrl`)
- **Curation** — `is_featured` toggled only by users where `global_profiles.is_admin = true` (checked in `toggleFeaturedAction`)
- **AMA** — logged-in users only. Realtime updates via Supabase channels. Upvote count maintained server-side on `interview_ama_questions.upvote_count`
- **Invite flow** — token stored in `interview_invites`, email sent via `/api/interviews/invites/send` (Resend). `acceptInviteAction` creates a draft interview pre-populated from invite data and seeds DEFAULT_SECTIONS
- **Transcription / AI summaries / network graph** — deferred to Phase 2. Schema columns (`transcript_text`, `summary`) are reserved
