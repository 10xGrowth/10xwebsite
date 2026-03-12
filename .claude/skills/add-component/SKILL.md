---
name: add-component
description: Add a new shadcn/ui component to the shared UI package
user-invocable: true
---

# Add a shadcn/ui Component

## Steps

1. **Run the shadcn CLI** from `packages/ui/`:
   ```bash
   cd packages/ui && pnpm dlx shadcn@latest add <component-name>
   ```

2. **Verify placement** — the component should land in `packages/ui/src/components/<component-name>.tsx`

3. **Do NOT manually edit** generated shadcn components. If customization is needed, either:
   - Override styles via Tailwind classes at the usage site
   - Create a wrapper component in the app's `src/components/`

4. **Export from barrel** — ensure `packages/ui/src/index.ts` exports the component if it should be available via `@platform/ui`. Otherwise it's importable via `@platform/ui/components/<component-name>`.

5. **Verify** — run `pnpm check` to confirm no type errors across apps.
