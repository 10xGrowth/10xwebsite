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
| `LegalArticle` | Shared shell for Privacy / Terms pages (hero band + prose content, branded by app slug) |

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

## Footer

`Footer` is a shared, per-app-aware component that reads `useAppConfig()` and `usePathname()`:
- Renders per-app gradient background + orb colours (keyed by slug)
- Logo: static imports rendered white (`brightness-0 invert`); public-path string logos (e.g. `/sevapremi-logo.jpg`) rendered as a branded chip with the app name
- Social icons: Twitter, LinkedIn, Instagram + **WhatsApp** (`wa.me/919820020753`) with a dynamically-generated, page-aware message
- WhatsApp message is personalised per app and per page (e.g. "I'm setting up a Circle on SevaPremi…")

## LegalArticle

`LegalArticle` is a shared shell used by each app's `/privacy` and `/terms` pages:
- Props: `title`, `subtitle`, `updatedDate`, `children`
- Reads `useAppConfig()` for app name + support email
- Per-slug hero gradient + chip colour (10xgrowth blue, sasarjan purple, sevapremi teal)
- Content rendered in Tailwind Typography (`prose prose-slate`) with app-tinted link colour
- Appends a Contact block and cross-links to the sibling legal page

Each app composes its own page: `Navbar + LegalArticle(content) + Footer`. Page metadata should use short titles (e.g. `title: "Privacy Policy"`) — the app layout's title template appends ` | AppName`.

## shadcn/ui Components (54)

Located in `packages/ui/src/components/`. **Do NOT manually edit** — regenerate via shadcn CLI.

accordion, alert-dialog, avatar, badge, button, card, checkbox, collapsible, command, dialog, drawer, dropdown-menu, form, hover-card, input, input-otp, label, menubar, navigation-menu, popover, progress, radio-group, resizable, scroll-area, select, separator, sheet, sidebar, skeleton, slider, switch, table, tabs, textarea, toast, toaster, toggle, toggle-group, tooltip, breadcrumb, calendar, chart, carousel, and more.

## Adding a New shadcn Component

```bash
npx shadcn@latest add <component-name> --cwd packages/ui
```
