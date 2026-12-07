import type { AuditLogItem } from "@/modules/audit/types";
import { createServerSupabaseClient } from "@/shared/lib/supabase/server";

export async function getRecentAuditLogs(limit = 10): Promise<AuditLogItem[]> {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("audit_logs")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error || !data) {
    return [];
  }

  return data as AuditLogItem[];
}
