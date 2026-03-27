---
title: "Tailwind Config"
section: "Global Configuration"
order: 4
---

# Tailwind Config

## Shared Preset

All apps extend a shared Tailwind preset defined in `packages/tailwind-config/base.ts`. Each app's `tailwind.config.ts` imports and extends this preset, ensuring consistent design tokens across the monorepo.

## Dark Mode

Dark mode is configured with the `class` strategy:

```ts
darkMode: ["class"]
```

Toggle dark mode by adding/removing the `dark` class on the `<html>` element. The `Providers` component from `@platform/ui` handles this via `next-themes`.

## CSS Variable Color System

All colors use **HSL values via CSS variables**. This allows each app to define its own brand palette by overriding variables in `globals.css`.

Color format in Tailwind config:

```ts
primary: {
  DEFAULT: "hsl(var(--primary) / <alpha-value>)",
  foreground: "hsl(var(--primary-foreground) / <alpha-value>)",
}
```

### Semantic Color Tokens

| Token | Purpose |
|-------|---------|
| `background` / `foreground` | Page background and default text |
| `card` / `card-foreground` | Card surfaces |
| `popover` / `popover-foreground` | Popover/dropdown surfaces |
| `primary` / `primary-foreground` | Primary brand color and its contrast text |
| `secondary` / `secondary-foreground` | Secondary brand color |
| `muted` / `muted-foreground` | Muted backgrounds and subdued text |
| `accent` / `accent-foreground` | Accent highlights |
| `destructive` / `destructive-foreground` | Error/danger states |
| `border` | Default border color |
| `input` | Form input borders |
| `ring` | Focus ring color |
| `chart-1` through `chart-5` | Chart/data visualization colors |
| `sidebar` / `sidebar-*` | Sidebar-specific colors (background, foreground, primary, accent, border, ring) |
| `status-online` / `status-away` / `status-busy` / `status-offline` | User presence indicators |

## Font System

Fonts are defined via CSS variables and mapped in the Tailwind config:

| Variable | Purpose |
|----------|---------|
| `--font-sans` | Primary sans-serif font |
| `--font-serif` | Serif font for headings/accents |
| `--font-mono` | Monospace font for code |

Each app loads its own Google Fonts in `layout.tsx` and assigns them to these CSS variables. This allows the shared UI components to use `font-sans`, `font-serif`, or `font-mono` classes without knowing which specific font is loaded.

## Border Radius

Custom border radius values for consistent rounded corners:

| Token | Value |
|-------|-------|
| `lg` | `0.5625rem` |
| `md` | `0.375rem` |
| `sm` | `0.1875rem` |

## Plugins

| Plugin | Purpose |
|--------|---------|
| `tailwindcss-animate` | Animation utilities for accordion, dialog, and other component transitions |
| `@tailwindcss/typography` | The `prose` class for rendering rich text / markdown content |

## Per-App Branding

Each app overrides CSS variables in its `globals.css` to establish its brand identity:

### 10xGrowth (`apps/10xgrowth/src/app/globals.css`)

- **Theme**: Green / tech
- Primary colors emphasize growth and technology

### SaSarjan (`apps/sasarjan/src/app/globals.css`)

- **Theme**: Purple / leadership
- Primary colors emphasize creativity and leadership

### SevaPremi (`apps/sevapremi/src/app/globals.css`)

- **Theme**: Orange / teal warm
- Custom brand colors: `seva-primary` (#E85D26), `seva-secondary` (#0D7377)
- Warm, community-focused palette

## How to Customize

To brand a new app or adjust an existing one:

1. **Override CSS variables** in your app's `globals.css`:

```css
@layer base {
  :root {
    --primary: 142 76% 36%;        /* Your primary hue */
    --primary-foreground: 0 0% 100%;
    --secondary: 199 89% 48%;
    --secondary-foreground: 0 0% 100%;
    /* ... other tokens */
  }

  .dark {
    --primary: 142 76% 46%;
    --primary-foreground: 0 0% 100%;
    /* ... dark mode overrides */
  }
}
```

2. **Load brand fonts** in your app's `layout.tsx`:

```tsx
import { Inter, Merriweather } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const merriweather = Merriweather({ subsets: ["latin"], variable: "--font-serif" });
```

3. **No changes needed in the shared preset.** All shared components read from CSS variables, so they automatically adopt your brand colors and fonts.
