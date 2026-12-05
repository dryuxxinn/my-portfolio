export interface ProfileSettings {
  full_name: string;
  brand_logo: string;
  typed_roles: string[];
  hero_bio: string;
  profile_image_url: string;
  cv_pdf_url: string;
  location: string;
  whatsapp_number: string;
  whatsapp_display: string;
  email: string;
  github_url: string;
  github_username: string;
  linkedin_url: string;
  linkedin_display: string;
  instagram_url: string;
  instagram_username: string;
  blog_url: string;
  cta_title: string;
  cta_subtitle: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  home_role?: string;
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
  home_institution?: string;
  major: string;
  home_major?: string;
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

export type CertificateCategory = "course" | "workshop" | "volunteer";

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  category: CertificateCategory;
  image_url: string;
  credential_url?: string | null;
  sort_order: number;
}

export interface ProjectAccordionItem {
  title: string;
  content: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  short_title: string;
  short_description: string;
  subtitle: string;
  category_badge: string;
  project_date: string;
  client_or_context: string;
  thumbnail_url: string;
  gallery_urls: string[];
  thumbnail_grid_urls?: string[];
  tech_stack: string[];
  lead_description: string;
  accordions: ProjectAccordionItem[];
  features_title: string;
  features: string[];
  primary_cta_label?: string | null;
  primary_cta_url?: string | null;
  secondary_cta_label?: string | null;
  secondary_cta_url?: string | null;
  is_featured: boolean;
  is_published: boolean;
  sort_order: number;
}
