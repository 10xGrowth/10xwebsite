# Notification System Implementation Guide

This guide provides an in-depth look at how the notification system is implemented across the 10xwebsites monorepo and how to integrate it into new features.

---

## 1. Database Schema

The notification system is backed by the `notifications` table in the shared database.

**File**: [packages/db/src/schema.ts]

```typescript
export const notifications = pgTable("notifications", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").notNull().references(() => globalProfiles.id),
  appId: uuid("app_id").notNull().references(() => apps.id),
  type: text("type").notNull(), // e.g., 'comment', 'like', 'new_response'
  title: text("title").notNull(),
  body: text("body"),
  link: text("link"), // URL to navigate when clicked
  isRead: boolean("is_read").default(false).notNull(),
  metadata: jsonb("metadata").$type<Record<string, unknown>>().default({}),
  createdAt: timestamp("created_at").defaultNow(),
});
```

### Key Fields:
- `userId`: The recipient of the notification.
- `appId`: The app context where the notification originated/belongs.
- `type`: A string identifier for the notification category.
- `link`: The path (e.g., `/community/post-id`) the user is taken to upon clicking.

---

## 2. Creating a Notification

Notifications are typically created on the server side within **Server Actions** or **API Routes** using Drizzle ORM.

### Steps to create a notification:
1. Identify the recipient (`userId`) and the app (`appId`).
2. Insert a new record into the `notifications` table.

**Example Implementation** (from `comment-actions.ts`):

```typescript
import { db, notifications } from '@platform/db/server';

// Inside your action
await db.insert(notifications).values({
  userId: targetUserId,
  appId: currentAppId,
  type: "comment",
  title: "New Comment",
  body: `${commenterName} commented on your post.`,
  link: `/community/${postId}`,
});
```

> [!TIP]
> Always check if the `targetUserId` is different from the `currentUserId` to avoid notifying users of their own actions.

---

## 3. Frontend Consumption

The frontend uses a dedicated hook and components located in the `packages/community` package.

### Hook: `useNotifications`
**File**: `packages/community/src/hooks/use-notifications.ts`

This hook handles:
- Fetching notifications for the current user and app.
- Counting unread notifications.
- Marking notifications as read (single or all).

```typescript
import { useNotifications } from '@platform/community/hooks';

const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications();
```

### Components:
- **`NotificationBell`**: A dropdown component typically placed in the `Navbar`.
- **`NotificationsContent`**: A full-page view for notifications (used in dashboard pages).

---

## 4. Integration Checklist

When adding notifications to a new feature, follow these steps:

### [ ] Step 1: Trigger Logic
Identify where the "event" happens (e.g., a new follower, a new like, a status change). In the corresponding Server Action, add the `db.insert(notifications)` logic.

### [ ] Step 2: Ensure App Context
Make sure you have access to the `appId`. If you only have the `appSlug`, you may need to query the `apps` table first.

### [ ] Step 3: Link Mapping
Define where the user should go when they click the notification. Ensure the `link` field starts with a `/` and is valid within the app.

### [ ] Step 4: UI Placement
If the app doesn't have it yet, add the `NotificationBell` to the `Navigation` or `Navbar` component.

---

## 5. Files to Reference

- **Schema Definition**: [schema.ts](/packages/db/src/schema.ts)
- **Server Actions Example**: [comment-actions.ts](/packages/community/src/actions/comment-actions.ts)
- **Frontend Hook**: [use-notifications.ts](/packages/community/src/hooks/use-notifications.ts)
- **UI Component**: [NotificationBell.tsx](/packages/community/src/components/NotificationBell.tsx)
