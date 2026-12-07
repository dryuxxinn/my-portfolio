"use client";

import { useEffect } from "react";
import { trackEventAction } from "@/modules/analytics/actions";

export default function ProjectViewTracker({ slug }: { slug: string }) {
  useEffect(() => {
    const key = `viewed:${slug}`;
    if (typeof window !== "undefined" && sessionStorage.getItem(key)) {
      return;
    }
    sessionStorage.setItem(key, "1");
    trackEventAction("project_view", slug);
  }, [slug]);

  return null;
}
