import type { AnalyticsSummary } from "@/modules/analytics/types";
import { createServerSupabaseClient } from "@/shared/lib/supabase/server";

export async function getAnalyticsSummary(): Promise<AnalyticsSummary> {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("analytics_events")
    .select("event_type, target")
    .order("created_at", { ascending: false })
    .limit(2000);

  if (error || !data) {
    return { totalProjectViews: 0, totalCvDownloads: 0, topProjects: [] };
  }

  let totalProjectViews = 0;
  let totalCvDownloads = 0;
  const projectCounts = new Map<string, number>();

  for (const row of data) {
    if (row.event_type === "cv_download") {
      totalCvDownloads += 1;
    } else if (row.event_type === "project_view") {
      totalProjectViews += 1;
      projectCounts.set(row.target, (projectCounts.get(row.target) ?? 0) + 1);
    }
  }

  const topProjects = Array.from(projectCounts.entries())
    .map(([slug, views]) => ({ slug, views }))
    .sort((a, b) => b.views - a.views)
    .slice(0, 5);

  return { totalProjectViews, totalCvDownloads, topProjects };
}
