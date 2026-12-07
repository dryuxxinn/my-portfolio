import { cache } from "react";
import { fallbackProjects } from "@/modules/projects/fallback";
import type { ProjectItem } from "@/modules/projects/types";
import {
  createPublicSupabaseClient,
  createServerSupabaseClient,
} from "@/shared/lib/supabase/server";

export const getPublishedProjects = cache(async (): Promise<ProjectItem[]> => {
  const supabase = createPublicSupabaseClient();
  if (!supabase) {
    return fallbackProjects.filter((p) => p.is_published);
  }

  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .eq("is_published", true)
    .order("sort_order", { ascending: true });

  if (error || !data) {
    if (error) console.error("getPublishedProjects error:", error.message);
    return fallbackProjects.filter((p) => p.is_published);
  }

  return data as ProjectItem[];
});

export const getFeaturedProjects = cache(async (): Promise<ProjectItem[]> => {
  const all = await getPublishedProjects();
  return all.filter((p) => p.is_featured);
});

export async function getAllProjectsAdmin(): Promise<ProjectItem[]> {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error || !data) {
    if (error) console.error("getAllProjectsAdmin error:", error.message);
    return [];
  }

  return data as ProjectItem[];
}

export async function getPublishedProjectSlugs(): Promise<string[]> {
  const all = await getPublishedProjects();
  return all.map((p) => p.slug);
}

export const getProjectBySlug = cache(
  async (slug: string): Promise<ProjectItem | null> => {
    const supabase = createPublicSupabaseClient();
    if (!supabase) {
      return (
        fallbackProjects.find((p) => p.slug === slug && p.is_published) ?? null
      );
    }

    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .eq("slug", slug)
      .eq("is_published", true)
      .maybeSingle();

    if (error) {
      console.error("getProjectBySlug error:", error.message);
      return null;
    }

    return (data as ProjectItem | null) ?? null;
  }
);

export async function getProjectsCount(): Promise<number> {
  const supabase = await createServerSupabaseClient();
  const { count } = await supabase
    .from("projects")
    .select("id", { count: "exact", head: true });
  return count ?? 0;
}
