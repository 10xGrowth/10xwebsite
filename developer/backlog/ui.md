---
title: "UI Backlog"
updated: "2026-03-29"
---

# UI Backlog

## High Priority

### Mobile Responsiveness Audit
- **Priority:** high
- **Status:** not-started
- **Description:** Audit all pages across all apps for mobile responsiveness. Fix layout issues on small screens.
- **Scope:** All apps' components and views

## Medium Priority

### Dark Mode Completion
- **Priority:** medium
- **Status:** not-started
- **Description:** Tailwind preset supports dark mode via class strategy, but not all components/pages handle it. Complete dark mode support.
- **Scope:** All apps' `globals.css`, component styles

### Loading Skeletons
- **Priority:** medium
- **Status:** not-started
- **Description:** Add loading skeletons for data-heavy pages (community feed, circle browse, dashboard). Currently shows blank or spinner.
- **Scope:** `packages/community/`, `packages/circles/`, dashboard pages

### Error Boundaries
- **Priority:** medium
- **Status:** not-started
- **Description:** Add React error boundaries to catch and display errors gracefully instead of blank screens.
- **Scope:** All apps' `layout.tsx`, new ErrorBoundary component in `packages/ui/`

## Low Priority

### Accessibility (a11y) Audit
- **Priority:** low
- **Status:** not-started
- **Description:** Run axe or similar tool, fix ARIA labels, keyboard navigation, screen reader support.
- **Scope:** All packages and apps

### Consistent Animation System
- **Priority:** low
- **Status:** not-started
- **Description:** Standardize page transitions and micro-interactions using Framer Motion or CSS animations.
- **Scope:** `packages/ui/`, all apps
