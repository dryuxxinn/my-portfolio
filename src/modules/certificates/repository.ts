import { cache } from "react";
import { fallbackCertificates } from "@/modules/certificates/fallback";
import type { CertificateItem } from "@/modules/certificates/types";
import {
  createPublicSupabaseClient,
  createServerSupabaseClient,
} from "@/shared/lib/supabase/server";

export const getCertificates = cache(async (): Promise<CertificateItem[]> => {
  const supabase = createPublicSupabaseClient();
  if (!supabase) return fallbackCertificates;

  const { data, error } = await supabase
    .from("certificates")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error || !data) {
    if (error) console.error("getCertificates error:", error.message);
    return fallbackCertificates;
  }

  return data as CertificateItem[];
});

export async function getCertificatesCount(): Promise<number> {
  const supabase = await createServerSupabaseClient();
  const { count } = await supabase
    .from("certificates")
    .select("id", { count: "exact", head: true });
  return count ?? 0;
}
