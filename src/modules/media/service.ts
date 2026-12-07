import type { SupabaseClient } from "@supabase/supabase-js";

export const MEDIA_BUCKET = "portfolio-media";
export const MAX_MEDIA_FILE_SIZE = 5 * 1024 * 1024; // 5MB
export const ALLOWED_MEDIA_MIME_TYPES = new Set([
  "image/webp",
  "image/png",
  "image/jpeg",
  "image/svg+xml",
  "application/pdf",
]);

export function extractStoragePath(publicUrl?: string | null): string | null {
  if (!publicUrl) return null;
  const marker = `/storage/v1/object/public/${MEDIA_BUCKET}/`;
  const idx = publicUrl.indexOf(marker);
  if (idx === -1) return null;
  return decodeURIComponent(publicUrl.slice(idx + marker.length));
}

export async function removeStorageUrls(
  supabase: SupabaseClient,
  urls: (string | null | undefined)[]
) {
  const paths = urls
    .map((u) => extractStoragePath(u))
    .filter((p): p is string => Boolean(p));

  if (paths.length > 0) {
    await supabase.storage.from(MEDIA_BUCKET).remove(paths);
  }
}
