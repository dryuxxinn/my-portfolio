import { cache } from "react";
import { fallbackProfile } from "@/modules/profile/fallback";
import type { ProfileSettings } from "@/modules/profile/types";
import { createPublicSupabaseClient } from "@/shared/lib/supabase/server";

export const getProfileSettings = cache(
  async (): Promise<ProfileSettings> => {
    const supabase = createPublicSupabaseClient();
    if (!supabase) return fallbackProfile;

    const { data, error } = await supabase
      .from("profile_settings")
      .select("*")
      .eq("id", 1)
      .maybeSingle();

    if (error || !data) {
      if (error) console.error("getProfileSettings error:", error.message);
      return fallbackProfile;
    }

    return data as ProfileSettings;
  }
);
