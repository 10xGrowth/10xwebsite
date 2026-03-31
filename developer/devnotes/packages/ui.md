---
title: "@platform/ui"
section: "Packages"
order: 2
---

# @platform/ui

Shared UI components, design system, and providers. Built on shadcn/ui + Radix UI.

**Location:** `packages/ui/src/`
**Import:** `@platform/ui` (barrel), `@platform/ui/components/<name>` (individual)

## Core Exports

| Export | Purpose |
|--------|---------|
| `cn()` | Classname utility (clsx + tailwind-merge) |
| `Providers` | QueryClientProvider + TooltipProvider + Toaster + ScrollToTop |
| `queryClient` | TanStack React Query client (staleTime: Infinity, no auto-refetch) |
| `apiRequest(method, url, data)` | Fetch wrapper with error handling |
| `getQueryFn({ on401 })` | Query function factory for React Query |
| `Footer` | Shared footer component |

## React Query Re-exports

`useQuery`, `useMutation`, `useQueryClient`, `useInfiniteQuery` — re-exported from TanStack for convenience.

## Dashboard Components

Located in `packages/ui/src/components/dashboard/`:

| Component | Props | Purpose |
|-----------|-------|---------|
| `DashboardLayout` | menuItems, children, activeProfileTitle, headerDescription, showProfile, profileSwitcher | Main layout wrapper (sidebar + header + content) |
| `DashboardHeader` | activeProfileTitle, description, profileSwitcher | Top bar with profile info and optional switcher |
| `Sidebar` | menuItems | Responsive sidebar with mobile drawer, active state detection |

`MenuItem` interface: `{ name: string, href: string, icon: LucideIcon }`

## Hooks

- `useToast()` — Toast notification system
- `useIsMobile()` — Responsive breakpoint detection
- `useDashboardMenu()` — Dashboard navigation configuration

## shadcn/ui Components (49+)

Located in `packages/ui/src/components/`. **Do NOT manually edit** — regenerate via shadcn CLI.

accordion, alert-dialog, avatar, badge, button, card, checkbox, collapsible, command, dialog, drawer, dropdown-menu, form, hover-card, input, label, menubar, navigation-menu, popover, progress, radio-group, scroll-area, select, separator, sidebar, skeleton, slider, switch, table, tabs, textarea, toast, toggle, toggle-group, tooltip, breadcrumb, calendar, chart, date-picker, pagination, resizable, sonner, and more.

## Adding a New shadcn Component

```bash
npx shadcn@latest add <component-name> --cwd packages/ui
```
