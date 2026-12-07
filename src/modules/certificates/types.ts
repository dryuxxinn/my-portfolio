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
