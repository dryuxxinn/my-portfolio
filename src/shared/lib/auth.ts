import { createServerSupabaseClient } from "@/shared/lib/supabase/server";

export async function requireAdmin() {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    throw new Error("Unauthorized: silakan login terlebih dahulu.");
  }

  return { supabase, user };
}
