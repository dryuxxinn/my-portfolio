export interface ExperienceItem {
  id: string;
  role: string;
  home_role?: string | null;
  company: string;
  period: string;
  short_summary: string;
  highlights: string[];
  show_on_home: boolean;
  sort_order: number;
}

export interface EducationItem {
  id: string;
  institution: string;
  home_institution?: string | null;
  major: string;
  home_major?: string | null;
  period: string;
  description: string;
  show_on_home: boolean;
  sort_order: number;
}

export interface SkillItem {
  id: string;
  description: string;
  sort_order: number;
}

export interface ToolItem {
  id: string;
  name: string;
  icon_url: string;
  show_on_home: boolean;
  sort_order: number;
}

export interface ExpertisePillarItem {
  id: string;
  icon: string;
  title: string;
  description: string;
  tags: string[];
  sort_order: number;
}
