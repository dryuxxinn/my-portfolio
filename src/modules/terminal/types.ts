export interface TerminalProfile {
  full_name: string;
  brand_logo: string;
  typed_roles: string[];
  hero_bio: string;
  cv_pdf_url: string;
  location: string;
  whatsapp_display: string;
  email: string;
  github_url: string;
  linkedin_url: string;
  instagram_url: string;
  blog_url: string;
  terminal_prompt?: string | null;
}

export interface TerminalExperience {
  role: string;
  company: string;
  period: string;
  short_summary: string;
}

export interface TerminalEducation {
  institution: string;
  major: string;
  period: string;
}

export interface TerminalProject {
  slug: string;
  short_title: string;
  category_badge: string;
}

export interface TerminalContextData {
  profile: TerminalProfile;
  experiences: TerminalExperience[];
  educations: TerminalEducation[];
  skills: { description: string }[];
  tools: { name: string }[];
  projects: TerminalProject[];
}

export interface TerminalEntry {
  id: string;
  kind: "command" | "output" | "accent" | "error";
  text: string;
}

export interface CommandEffect {
  entries: TerminalEntry[];
  clear?: boolean;
  close?: boolean;
  navigateTo?: string;
  openExternalUrl?: string;
}
