import type { ContactMessageItem } from "@/modules/messages/types";
import { createServerSupabaseClient } from "@/shared/lib/supabase/server";

export async function getMessagesAdmin(): Promise<ContactMessageItem[]> {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("contact_messages")
    .select("*")
    .order("created_at", { ascending: false });

  if (error || !data) {
    return [];
  }

  return data as ContactMessageItem[];
}

export async function getUnreadMessagesCount(): Promise<number> {
  const supabase = await createServerSupabaseClient();
  const { count } = await supabase
    .from("contact_messages")
    .select("id", { count: "exact", head: true })
    .eq("is_read", false);
  return count ?? 0;
}
