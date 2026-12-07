"use server";

import { recordAuditLog } from "@/modules/audit/service";
import type { ProfileSettings } from "@/modules/profile/types";
import type { ActionResult } from "@/shared/lib/action-result";
import { requireAdmin } from "@/shared/lib/auth";
import { revalidatePortfolio } from "@/shared/lib/revalidate";

export async function updateProfileAction(
  payload: ProfileSettings
): Promise<ActionResult> {
  try {
    const { supabase, user } = await requireAdmin();
    const { error } = await supabase.from("profile_settings").upsert(
      {
        id: 1,
        ...payload,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "id" }
    );
    if (error) return { ok: false, error: error.message };
    await recordAuditLog(supabase, {
      actorEmail: user.email ?? "admin",
      action: "UPDATE",
      entity: "profile_settings",
      summary: `Update profil (${payload.full_name})`,
    });
    revalidatePortfolio();
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Gagal menyimpan profil.",
    };
  }
}
