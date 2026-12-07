import type { SupabaseClient } from "@supabase/supabase-js";

export async function recordAuditLog(
  supabase: SupabaseClient,
  payload: {
    actorEmail: string;
    action: string;
    entity: string;
    summary: string;
  }
) {
  try {
    await supabase.from("audit_logs").insert({
      actor_email: payload.actorEmail,
      action: payload.action,
      entity: payload.entity,
      summary: payload.summary,
    });
  } catch {
    // Non-blocking: never fail an admin mutation if audit_logs migration isn't applied yet
  }
}
