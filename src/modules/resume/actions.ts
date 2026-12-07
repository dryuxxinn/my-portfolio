"use server";

import { recordAuditLog } from "@/modules/audit/service";
import { removeStorageUrls } from "@/modules/media/service";
import type { ActionResult } from "@/shared/lib/action-result";
import { requireAdmin } from "@/shared/lib/auth";
import { revalidatePortfolio } from "@/shared/lib/revalidate";

export async function saveExperienceAction(payload: {
  id?: string;
  role: string;
  home_role?: string | null;
  company: string;
  period: string;
  short_summary: string;
  highlights: string[];
  show_on_home: boolean;
  sort_order: number;
}): Promise<ActionResult> {
  try {
    const { supabase } = await requireAdmin();
    const { id, ...fields } = payload;
    const { error } = id
      ? await supabase.from("experiences").update(fields).eq("id", id)
      : await supabase.from("experiences").insert(fields);
    if (error) return { ok: false, error: error.message };
    revalidatePortfolio();
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Gagal menyimpan experience.",
    };
  }
}

export async function deleteExperienceAction(id: string): Promise<ActionResult> {
  try {
    const { supabase } = await requireAdmin();
    const { error } = await supabase.from("experiences").delete().eq("id", id);
    if (error) return { ok: false, error: error.message };
    revalidatePortfolio();
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Gagal menghapus experience.",
    };
  }
}

export async function saveEducationAction(payload: {
  id?: string;
  institution: string;
  home_institution?: string | null;
  major: string;
  home_major?: string | null;
  period: string;
  description: string;
  show_on_home: boolean;
  sort_order: number;
}): Promise<ActionResult> {
  try {
    const { supabase } = await requireAdmin();
    const { id, ...fields } = payload;
    const { error } = id
      ? await supabase.from("educations").update(fields).eq("id", id)
      : await supabase.from("educations").insert(fields);
    if (error) return { ok: false, error: error.message };
    revalidatePortfolio();
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Gagal menyimpan education.",
    };
  }
}

export async function deleteEducationAction(id: string): Promise<ActionResult> {
  try {
    const { supabase } = await requireAdmin();
    const { error } = await supabase.from("educations").delete().eq("id", id);
    if (error) return { ok: false, error: error.message };
    revalidatePortfolio();
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Gagal menghapus education.",
    };
  }
}

export async function saveSkillAction(payload: {
  id?: string;
  description: string;
  sort_order: number;
}): Promise<ActionResult> {
  try {
    const { supabase } = await requireAdmin();
    const { id, ...fields } = payload;
    const { error } = id
      ? await supabase.from("skills").update(fields).eq("id", id)
      : await supabase.from("skills").insert(fields);
    if (error) return { ok: false, error: error.message };
    revalidatePortfolio();
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Gagal menyimpan skill.",
    };
  }
}

export async function deleteSkillAction(id: string): Promise<ActionResult> {
  try {
    const { supabase } = await requireAdmin();
    const { error } = await supabase.from("skills").delete().eq("id", id);
    if (error) return { ok: false, error: error.message };
    revalidatePortfolio();
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Gagal menghapus skill.",
    };
  }
}

export async function saveToolAction(payload: {
  id?: string;
  name: string;
  icon_url: string;
  show_on_home: boolean;
  sort_order: number;
}): Promise<ActionResult> {
  try {
    const { supabase } = await requireAdmin();
    const { id, ...fields } = payload;
    const { error } = id
      ? await supabase.from("tools").update(fields).eq("id", id)
      : await supabase.from("tools").insert(fields);
    if (error) return { ok: false, error: error.message };
    revalidatePortfolio();
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Gagal menyimpan tool.",
    };
  }
}

export async function deleteToolAction(
  id: string,
  iconUrl?: string
): Promise<ActionResult> {
  try {
    const { supabase } = await requireAdmin();
    const { error } = await supabase.from("tools").delete().eq("id", id);
    if (error) return { ok: false, error: error.message };
    await removeStorageUrls(supabase, [iconUrl]);
    revalidatePortfolio();
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Gagal menghapus tool.",
    };
  }
}

export async function saveExpertiseAction(payload: {
  id?: string;
  icon: string;
  title: string;
  description: string;
  tags: string[];
  sort_order: number;
}): Promise<ActionResult> {
  try {
    const { supabase, user } = await requireAdmin();
    const { id, ...fields } = payload;
    const { error } = id
      ? await supabase.from("expertise_pillars").update(fields).eq("id", id)
      : await supabase.from("expertise_pillars").insert(fields);
    if (error) return { ok: false, error: error.message };
    await recordAuditLog(supabase, {
      actorEmail: user.email ?? "admin",
      action: id ? "UPDATE" : "CREATE",
      entity: "expertise_pillars",
      summary: `${id ? "Update" : "Tambah"} pilar keahlian "${fields.title}"`,
    });
    revalidatePortfolio();
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error:
        err instanceof Error ? err.message : "Gagal menyimpan pilar keahlian.",
    };
  }
}

export async function deleteExpertiseAction(id: string): Promise<ActionResult> {
  try {
    const { supabase, user } = await requireAdmin();
    const { error } = await supabase
      .from("expertise_pillars")
      .delete()
      .eq("id", id);
    if (error) return { ok: false, error: error.message };
    await recordAuditLog(supabase, {
      actorEmail: user.email ?? "admin",
      action: "DELETE",
      entity: "expertise_pillars",
      summary: `Hapus pilar keahlian (${id.slice(0, 8)})`,
    });
    revalidatePortfolio();
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error:
        err instanceof Error ? err.message : "Gagal menghapus pilar keahlian.",
    };
  }
}
