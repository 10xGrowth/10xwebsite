---
name: add-page
description: Add a new page following the project's view pattern
user-invocable: true
---

# Add a New Page

This project separates route files from view logic. Follow this pattern exactly.

## 1. Create the view component
Create `apps/<app>/src/views/<PageName>View.tsx`:
```tsx
export default function PageNameView() {
  return (
    // page content here
  );
}
```

## 2. Create the route page
Create `apps/<app>/src/app/<route>/page.tsx`:
```tsx
import type { Metadata } from "next";
import PageNameView from "@/views/PageNameView";

export const metadata: Metadata = {
  title: "Page Title | App Name",
  description: "Page description for SEO",
};

export default function PageNamePage() {
  return <PageNameView />;
}
```

## Rules
- The `page.tsx` file is a **thin wrapper** — it exports metadata and renders the view component
- All meaningful UI and logic lives in `src/views/`
- Use `@/*` path alias for imports within the app
- If the page needs app-specific layout (e.g., navigation), compose it inside the view or use a layout.tsx at the route level
