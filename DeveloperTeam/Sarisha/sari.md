# Notifications & Settings Developer Guide
**Apps Covered:** 10xGrowth, Sasarjan, and the wider monorepo

This guide provides an overview of the Notifications and Settings systems implemented across the monorepo, specifically highlighting how they are configured for **10xGrowth** and **Sasarjan**. It is designed for new developers who need to extend or modify these features.

## 1. Settings System

The settings system is designed to be modular and consistent across different apps while allowing for app-specific customizations (like how 10xGrowth omits the Notifications tab, while Sasarjan includes it).

### Architecture
- **Location**: `apps/<app-name>/src/components/settings/`
- **Main Container**: `SettingsContent.tsx`
- **Sections**: Individual components (e.g., `AccountSection.tsx`, `SecuritySection.tsx`) that represent a tab's content.

### Using Tabs
Settings are organized using the `@platform/ui` Tabs component. Each tab corresponds to a specific area of configuration.

**10xGrowth Tabs Example:**
`Profiles` | `Account` | `Security` | `Privacy` | `Billing` | `Danger Zone`

**Sasarjan Tabs Example:**
`Account` | `Notifications` | `Privacy` | `Billing` | `Danger Zone`

```tsx
// Example structure from SettingsContent.tsx
<Tabs defaultValue="account">
  <TabsList>
    <TabsTrigger value="account"><User /> Account</TabsTrigger>
    {/* Sasarjan explicitly includes Notifications */}
    <TabsTrigger value="notifications"><Bell /> Notifications</TabsTrigger>
    <TabsTrigger value="security"><Lock /> Security</TabsTrigger>
  </TabsList>

  <TabsContent value="account"><AccountSection /></TabsContent>
  <TabsContent value="notifications"><NotificationsSection /></TabsContent>
</Tabs>
```

### Key Sections
1. **AccountSection**: Handles global user data (name, avatar) stored in the `global_profiles` table.
2. **ProfileManager**: (Imported from `@platform/auth`) Manages app-specific professional identities (e.g., Student, Entrepreneur) in the `user_profiles` table. Highly utilized in 10xGrowth.
3. **SecuritySection**: Facilitates password updates via Supabase Auth.
4. **Danger Zone**: Handles destructive actions like account deletion.

---

## 2. Notification System

The monorepo uses a shared notification system that supports both **In-App** and **Browser-Native** notifications.

### Database Schema
Notifications are stored in the shared `notifications` table in PostgreSQL:
- `userId`: The recipient.
- `actorId`: The user who triggered the notification.
- `type`: Category of notification (e.g., `like`, `comment`, `new_response`).
- `message`: The text displayed to the user.
- `isRead`: Status toggle for in-app display.

### Triggering Notifications
Notifications are typically triggered from **Server Actions** in `packages/community/src/actions/`. When an action (like a "Like") occurs, a record is inserted into the `notifications` table.

### In-App Notifications
- **Dropdown**: Handled by the `NotificationsDropdown` component in the app's `Navigation` or `Navbar`.
- **Polling**: Uses short-polling (3s) for near real-time updates without WebSockets.

### Browser (Native) Notifications
We use the native Browser Notification API for desktop alerts. **Sasarjan** heavily utilizes this pattern.

1. **Permission Trigger**: The `NotificationsSection` in Sasarjan includes a button to call `Notification.requestPermission()`.
2. **Implementation in Sasarjan**:
   ```tsx
   const requestPermission = async () => {
     const result = await Notification.requestPermission();
     if (result === 'granted') {
       // Browser will now allow desktop alerts
     }
   };
   ```
3. **Important Design Choice**: All apps (10xGrowth, Sasarjan) follow a **privacy-first, streamlined** approach. We have removed redundant "Activity Toggle" switches (like turning off email/in-app per feature) in favor of a simpler "Enable Desktop Notifications" model to avoid cluttering the interface with unused settings.

---

## 3. How to add Settings to a new app

1. **Copy Components**: Copy the `settings/` directory from `apps/10xgrowth` or `apps/sasarjan` to your new app. (Choose 10xGrowth if you don't need a notification tab, choose Sasarjan if you do).
2. **Update Page**: Create `apps/<your-app>/src/app/dashboard/settings/page.tsx`:
   ```tsx
   import { DashboardLayout } from "@platform/ui/components/dashboard";
   import { SettingsContent } from "../../../components/settings/SettingsContent";

   export default function Settings() {
     return (
       <DashboardLayout>
         <SettingsContent />
       </DashboardLayout>
     );
   }
   ```
3. **Configure Menu**: Add the "Settings" link to your app's `useDashboardMenu` hook in `packages/ui/src/use-dashboard-menu.ts`.

---

## Best Practices
- **Consistency**: Use the `bg-muted/30` and `rounded-3xl` styles for setting cards to match the platform's premium design.
- **Global vs Local**: Personal info like "Name" should update `global_profiles`. App-specific roles or preferences should update `user_profiles.metadata`.
- **Feedback**: Always use the `useToast` hook to provide instant feedback for saved changes or errors.
