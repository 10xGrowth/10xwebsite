import { supabase } from "@platform/auth";

export const MEDIA_BUCKET = "changemaker-media";

export async function uploadInterviewMedia(
  userId: string,
  file: File,
  opts: { prefix?: string } = {},
): Promise<{ url: string; storagePath: string }> {
  const prefix = opts.prefix ?? "general";
  const ext = file.name.split(".").pop() ?? "bin";
  const storagePath = `${userId}/${prefix}/${Date.now()}-${crypto.randomUUID()}.${ext}`;

  const { error } = await supabase.storage.from(MEDIA_BUCKET).upload(storagePath, file, {
    upsert: false,
    contentType: file.type,
  });
  if (error) throw error;

  const { data } = supabase.storage.from(MEDIA_BUCKET).getPublicUrl(storagePath);
  return { url: data.publicUrl, storagePath };
}

export function parseEmbedUrl(url: string): { kind: "youtube" | "vimeo" | "other"; embedUrl: string } {
  try {
    const u = new URL(url);
    const host = u.hostname.replace(/^www\./, "");
    if (host === "youtube.com" || host === "m.youtube.com") {
      const id = u.searchParams.get("v");
      if (id) return { kind: "youtube", embedUrl: `https://www.youtube.com/embed/${id}` };
    }
    if (host === "youtu.be") {
      const id = u.pathname.replace(/^\//, "");
      if (id) return { kind: "youtube", embedUrl: `https://www.youtube.com/embed/${id}` };
    }
    if (host === "vimeo.com" || host === "player.vimeo.com") {
      const id = u.pathname.split("/").filter(Boolean).pop();
      if (id) return { kind: "vimeo", embedUrl: `https://player.vimeo.com/video/${id}` };
    }
    return { kind: "other", embedUrl: url };
  } catch {
    return { kind: "other", embedUrl: url };
  }
}
