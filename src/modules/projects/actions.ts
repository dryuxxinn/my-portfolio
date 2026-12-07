"use server";

import { recordAuditLog } from "@/modules/audit/service";
import { removeStorageUrls } from "@/modules/media/service";
import type { ProjectAccordionItem } from "@/modules/projects/types";
import type { ActionResult } from "@/shared/lib/action-result";
import { requireAdmin } from "@/shared/lib/auth";
import { revalidatePortfolio } from "@/shared/lib/revalidate";

export async function saveProjectAction(payload: {
  id?: string;
  previousSlug?: string;
  slug: string;
  title: string;
  short_title: string;
  short_description: string;
  subtitle: string;
  category_badge: string;
  project_date: string;
  client_or_context: string;
  thumbnail_url: string;
  gallery_urls: string[];
  thumbnail_grid_urls: string[];
  tech_stack: string[];
  lead_description: string;
  accordions: ProjectAccordionItem[];
  features_title: string;
  features: string[];
  primary_cta_label?: string | null;
  primary_cta_url?: string | null;
  secondary_cta_label?: string | null;
  secondary_cta_url?: string | null;
  is_featured: boolean;
  is_published: boolean;
  sort_order: number;
}): Promise<ActionResult> {
  try {
    const { supabase, user } = await requireAdmin();
    const { id, previousSlug, ...fields } = payload;

    const cleanSlug = fields.slug
      .trim()
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9-]/g, "");

    if (!cleanSlug) {
      return { ok: false, error: "Slug URL wajib diisi (huruf/angka/strip)." };
    }

    const dataToSave = {
      ...fields,
      slug: cleanSlug,
      updated_at: new Date().toISOString(),
    };

    const { error } = id
      ? await supabase.from("projects").update(dataToSave).eq("id", id)
      : await supabase.from("projects").insert(dataToSave);

    if (error) return { ok: false, error: error.message };

    await recordAuditLog(supabase, {
      actorEmail: user.email ?? "admin",
      action: id ? "UPDATE" : "CREATE",
      entity: "projects",
      summary: `${id ? "Update" : "Tambah"} project "${cleanSlug}"`,
    });

    revalidatePortfolio([cleanSlug, previousSlug]);
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Gagal menyimpan project.",
    };
  }
}

export async function deleteProjectAction(
  id: string,
  slug: string,
  mediaUrls: string[]
): Promise<ActionResult> {
  try {
    const { supabase } = await requireAdmin();
    const { error } = await supabase.from("projects").delete().eq("id", id);
    if (error) return { ok: false, error: error.message };
    await removeStorageUrls(supabase, mediaUrls);
    revalidatePortfolio([slug]);
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Gagal menghapus project.",
    };
  }
}
