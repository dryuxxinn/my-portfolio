export type AnalyticsEventType = "project_view" | "cv_download";

export interface AnalyticsSummary {
  totalProjectViews: number;
  totalCvDownloads: number;
  topProjects: { slug: string; views: number }[];
}
