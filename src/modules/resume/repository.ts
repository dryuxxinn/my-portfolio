import { cache } from "react";
import {
  fallbackEducations,
  fallbackExperiences,
  fallbackExpertisePillars,
  fallbackSkills,
  fallbackTools,
} from "@/modules/resume/fallback";
import type {
  EducationItem,
  ExperienceItem,
  ExpertisePillarItem,
  SkillItem,
  ToolItem,
} from "@/modules/resume/types";
import {
  createPublicSupabaseClient,
  createServerSupabaseClient,
} from "@/shared/lib/supabase/server";

export const getFullResumeData = cache(
  async (): Promise<{
    experiences: ExperienceItem[];
    educations: EducationItem[];
    skills: SkillItem[];
    tools: ToolItem[];
  }> => {
    const supabase = createPublicSupabaseClient();
    if (!supabase) {
      return {
        experiences: fallbackExperiences,
        educations: fallbackEducations,
        skills: fallbackSkills,
        tools: fallbackTools,
      };
    }

    const [expRes, eduRes, skillsRes, toolsRes] = await Promise.all([
      supabase
        .from("experiences")
        .select("*")
        .order("sort_order", { ascending: true }),
      supabase
        .from("educations")
        .select("*")
        .order("sort_order", { ascending: true }),
      supabase
        .from("skills")
        .select("*")
        .order("sort_order", { ascending: true }),
      supabase
        .from("tools")
        .select("*")
        .order("sort_order", { ascending: true }),
    ]);

    return {
      experiences:
        (expRes.data as ExperienceItem[] | null) ?? fallbackExperiences,
      educations: (eduRes.data as EducationItem[] | null) ?? fallbackEducations,
      skills: (skillsRes.data as SkillItem[] | null) ?? fallbackSkills,
      tools: (toolsRes.data as ToolItem[] | null) ?? fallbackTools,
    };
  }
);

export const getHomeResumeData = cache(
  async (): Promise<{
    experiences: ExperienceItem[];
    educations: EducationItem[];
    tools: ToolItem[];
  }> => {
    const full = await getFullResumeData();
    return {
      experiences: full.experiences.filter((e) => e.show_on_home),
      educations: full.educations.filter((e) => e.show_on_home),
      tools: full.tools.filter((t) => t.show_on_home),
    };
  }
);

export const getExpertisePillars = cache(
  async (): Promise<ExpertisePillarItem[]> => {
    const supabase = createPublicSupabaseClient();
    if (!supabase) return fallbackExpertisePillars;

    const { data, error } = await supabase
      .from("expertise_pillars")
      .select("*")
      .order("sort_order", { ascending: true });

    if (error || !data || data.length === 0) {
      return fallbackExpertisePillars;
    }

    return data as ExpertisePillarItem[];
  }
);

export async function getResumeCounts() {
  const supabase = await createServerSupabaseClient();
  const [expRes, eduRes, skillsRes, toolsRes] = await Promise.all([
    supabase.from("experiences").select("id", { count: "exact", head: true }),
    supabase.from("educations").select("id", { count: "exact", head: true }),
    supabase.from("skills").select("id", { count: "exact", head: true }),
    supabase.from("tools").select("id", { count: "exact", head: true }),
  ]);

  return {
    experiences: expRes.count ?? 0,
    educations: eduRes.count ?? 0,
    skills: skillsRes.count ?? 0,
    tools: toolsRes.count ?? 0,
  };
}
