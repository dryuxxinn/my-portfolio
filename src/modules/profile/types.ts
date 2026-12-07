export interface HeroBadge {
  icon: string;
  label: string;
  position: "ubuntu" | "code" | "creativity";
}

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
  footer_eyebrow?: string;
  timezone?: string;
  footer_note?: string;
  seo_title?: string | null;
  seo_description?: string | null;
  hero_badges?: HeroBadge[] | null;
  stat_highlight_value?: string | null;
  stat_highlight_label?: string | null;
  terminal_prompt?: string | null;
}
