"use server";

import type { AnalyticsEventType } from "@/modules/analytics/types";
import { createPublicSupabaseClient } from "@/shared/lib/supabase/server";

export async function trackEventAction(
  eventType: AnalyticsEventType,
  target: string
): Promise<void> {
  try {
    const supabase = createPublicSupabaseClient();
    if (!supabase) return;
    await supabase.from("analytics_events").insert({
      event_type: eventType,
      target: target.slice(0, 120),
    });
  } catch {
    // Best-effort tracking: never disrupt user experience
  }
}
