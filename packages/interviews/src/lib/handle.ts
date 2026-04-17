import { supabase } from "@platform/auth";

export function slugifyHandle(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
}

export async function resolveUniqueHandle(displayName: string): Promise<string> {
  const base = slugifyHandle(displayName) || "changemaker";
  let candidate = base;
  let n = 1;
  // Best-effort collision resolution (owner can only set once, so this runs at onboarding).
  while (n < 50) {
    const { data, error } = await supabase
      .from("changemaker_interviews")
      .select("id")
      .eq("handle", candidate)
      .maybeSingle();
    if (error) break;
    if (!data) return candidate;
    n += 1;
    candidate = `${base}-${n}`;
  }
  return `${base}-${Date.now()}`;
}
