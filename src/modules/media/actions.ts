"use server";

import {
  ALLOWED_MEDIA_MIME_TYPES,
  MAX_MEDIA_FILE_SIZE,
  MEDIA_BUCKET,
  removeStorageUrls,
} from "@/modules/media/service";
import type { ActionResult } from "@/shared/lib/action-result";
import { requireAdmin } from "@/shared/lib/auth";

export async function uploadMediaAction(
  formData: FormData
): Promise<ActionResult<{ url: string }>> {
  try {
    const { supabase } = await requireAdmin();
    const file = formData.get("file");
    const folder = String(formData.get("folder") || "misc").replace(
      /[^a-z0-9/_-]/gi,
      ""
    );
    const previousUrl = formData.get("previousUrl")
      ? String(formData.get("previousUrl"))
      : null;

    if (!(file instanceof File) || file.size === 0) {
      return { ok: false, error: "File tidak ditemukan." };
    }
    if (file.size > MAX_MEDIA_FILE_SIZE) {
      return { ok: false, error: "Ukuran file maksimal 5 MB." };
    }
    if (!ALLOWED_MEDIA_MIME_TYPES.has(file.type)) {
      return {
        ok: false,
        error: "Format file tidak didukung (hanya webp, png, jpg, svg, pdf).",
      };
    }

    const cleanName = file.name
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9._-]/g, "");
    const storagePath = `${folder}/${Date.now()}-${cleanName}`;

    const arrayBuffer = await file.arrayBuffer();
    const { error: uploadError } = await supabase.storage
      .from(MEDIA_BUCKET)
      .upload(storagePath, arrayBuffer, {
        contentType: file.type,
        upsert: false,
      });

    if (uploadError) {
      return { ok: false, error: uploadError.message };
    }

    const { data } = supabase.storage
      .from(MEDIA_BUCKET)
      .getPublicUrl(storagePath);

    if (previousUrl && previousUrl !== data.publicUrl) {
      await removeStorageUrls(supabase, [previousUrl]);
    }

    return { ok: true, data: { url: data.publicUrl } };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Gagal meng-upload file.",
    };
  }
}
