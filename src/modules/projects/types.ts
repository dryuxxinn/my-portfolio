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
