"use server";

import type { CertificateCategory } from "@/modules/certificates/types";
import { removeStorageUrls } from "@/modules/media/service";
import type { ActionResult } from "@/shared/lib/action-result";
import { requireAdmin } from "@/shared/lib/auth";
import { revalidatePortfolio } from "@/shared/lib/revalidate";

export async function saveCertificateAction(payload: {
  id?: string;
  title: string;
  issuer: string;
  category: CertificateCategory;
  image_url: string;
  credential_url?: string | null;
  sort_order: number;
}): Promise<ActionResult> {
  try {
    const { supabase } = await requireAdmin();
    const { id, ...fields } = payload;
    const { error } = id
      ? await supabase.from("certificates").update(fields).eq("id", id)
      : await supabase.from("certificates").insert(fields);
    if (error) return { ok: false, error: error.message };
    revalidatePortfolio();
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Gagal menyimpan sertifikat.",
    };
  }
}

export async function deleteCertificateAction(
  id: string,
  imageUrl?: string
): Promise<ActionResult> {
  try {
    const { supabase } = await requireAdmin();
    const { error } = await supabase.from("certificates").delete().eq("id", id);
    if (error) return { ok: false, error: error.message };
    await removeStorageUrls(supabase, [imageUrl]);
    revalidatePortfolio();
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Gagal menghapus sertifikat.",
    };
  }
}
