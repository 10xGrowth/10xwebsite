---
title: "@platform/tailwind-config"
section: "Packages"
order: 8
---

# @platform/tailwind-config

Shared Tailwind CSS preset used by all apps.

**Location:** `packages/tailwind-config/`
**Main file:** `base.ts` — exports `Partial<Config>`

## Color System (HSL CSS Variables)

All colors use the pattern `hsl(var(--token) / <alpha-value>)`:

| Token | Purpose |
|-------|---------|
| `background` / `foreground` | Page background and text |
| `card` / `card-foreground` | Card surfaces |
| `popover` / `popover-foreground` | Popover/dropdown surfaces |
| `primary` / `primary-foreground` | Primary brand color |
| `secondary` / `secondary-foreground` | Secondary brand color |
| `muted` / `muted-foreground` | Muted/disabled states |
| `accent` / `accent-foreground` | Accent highlights |
| `destructive` | Error/danger actions |
| `border`, `input`, `ring` | Borders, inputs, focus rings |
| `chart-1` through `chart-5` | Chart/graph colors |
| `sidebar`, `sidebar-primary`, `sidebar-accent` | Sidebar theming |
| `status-online/away/busy/offline` | Presence indicators |

## Font Families

- `--font-sans` — Primary sans-serif
- `--font-serif` — Serif (headings in some apps)
- `--font-mono` — Monospace (code)

## Border Radius

- `lg`: 0.5625rem
- `md`: 0.375rem
- `sm`: 0.1875rem

## Plugins

- `tailwindcss-animate` — Accordion open/close animations, general animation utilities
- `@tailwindcss/typography` — Prose styles for markdown/rich content

## Dark Mode

Strategy: `["class"]` — toggle via class on `<html>` element.

## Usage in Apps

```typescript
// apps/<app>/tailwind.config.ts
import baseConfig from "@platform/tailwind-config/base";

export default {
  presets: [baseConfig],
  content: ["./src/**/*.{ts,tsx}", "../../packages/*/src/**/*.{ts,tsx}"],
  // app-specific extensions...
};
```

Brand customization happens in each app's `globals.css` by overriding CSS variables.
