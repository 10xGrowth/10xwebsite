'use client';

import { useRef, useState } from "react";
import { supabase } from "./supabase";
import { Loader2, Camera } from "lucide-react";
import { cn } from "@platform/ui";

interface AvatarUploadProps {
  currentUrl?: string | null;
  userId: string;
  /** Storage path prefix, e.g. "global" or "profiles/volunteer" */
  pathPrefix?: string;
  size?: "sm" | "md" | "lg";
  onUploaded: (url: string) => Promise<void>;
}

const SIZE = { sm: "w-14 h-14", md: "w-20 h-20", lg: "w-28 h-28" };
const ICON = { sm: "w-4 h-4", md: "w-5 h-5", lg: "w-6 h-6" };

export function AvatarUpload({ currentUrl, userId, pathPrefix = "global", size = "md", onUploaded }: AvatarUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const ext = file.name.split('.').pop();
      const path = `avatars/${userId}/${pathPrefix}-${Date.now()}.${ext}`;
      const { error: uploadError } = await supabase.storage
        .from("changemaker-media")
        .upload(path, file, { upsert: true, contentType: file.type });
      if (uploadError) throw uploadError;
      const { data } = supabase.storage.from("changemaker-media").getPublicUrl(path);
      await onUploaded(data.publicUrl);
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <button
      type="button"
      onClick={() => inputRef.current?.click()}
      disabled={uploading}
      className={cn(
        "relative rounded-full overflow-hidden border-2 border-border bg-muted shrink-0 group",
        SIZE[size]
      )}
    >
      {currentUrl ? (
        <img src={currentUrl} alt="Avatar" className="w-full h-full object-cover" />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-muted-foreground text-xl font-bold">
          ?
        </div>
      )}

      <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
        {uploading
          ? <Loader2 className={cn("animate-spin text-white", ICON[size])} />
          : <Camera className={cn("text-white", ICON[size])} />}
      </div>

      <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={handleFile} />
    </button>
  );
}
