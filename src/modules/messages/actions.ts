"use server";

import { revalidatePath } from "next/cache";
import { recordAuditLog } from "@/modules/audit/service";
import type { ActionResult } from "@/shared/lib/action-result";
import { requireAdmin } from "@/shared/lib/auth";
import { createPublicSupabaseClient } from "@/shared/lib/supabase/server";

const rateLimitMap = new Map<string, number>();
const COOLDOWN_MS = 30_000;

async function sendTelegramNotification(payload: {
  name: string;
  email: string;
  subject: string;
  message: string;
}) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return;

  const text = [
    "📩 Pesan Baru dari Portfolio",
    `Nama: ${payload.name}`,
    `Email: ${payload.email}`,
    `Subjek: ${payload.subject}`,
    "",
    payload.message,
  ].join("\n");

  try {
    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text }),
    });
  } catch {
    // Non-blocking notification
  }
}

export async function submitContactMessageAction(payload: {
  name: string;
  email: string;
  subject: string;
  message: string;
  honeypot?: string;
}): Promise<ActionResult> {
  try {
    // Honeypot anti-spam
    if (payload.honeypot && payload.honeypot.trim().length > 0) {
      return { ok: true };
    }

    const name = payload.name.trim();
    const email = payload.email.trim().toLowerCase();
    const subject = payload.subject.trim();
    const message = payload.message.trim();

    if (name.length < 2 || subject.length < 2 || message.length < 5) {
      return { ok: false, error: "Mohon lengkapi semua kolom dengan benar." };
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return { ok: false, error: "Format email tidak valid." };
    }

    const lastSent = rateLimitMap.get(email);
    if (lastSent && Date.now() - lastSent < COOLDOWN_MS) {
      return {
        ok: false,
        error: "Terlalu cepat. Mohon tunggu 30 detik sebelum mengirim ulang.",
      };
    }

    const supabase = createPublicSupabaseClient();
    if (!supabase) {
      return { ok: false, error: "Konfigurasi database belum tersedia." };
    }

    const { error } = await supabase.from("contact_messages").insert({
      name: name.slice(0, 120),
      email: email.slice(0, 160),
      subject: subject.slice(0, 160),
      message: message.slice(0, 3000),
    });

    if (error) {
      return { ok: false, error: error.message };
    }

    rateLimitMap.set(email, Date.now());
    await sendTelegramNotification({ name, email, subject, message });
    revalidatePath("/admin");
    revalidatePath("/admin/messages");

    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Gagal mengirim pesan.",
    };
  }
}

export async function markMessageReadAction(
  id: string,
  isRead: boolean
): Promise<ActionResult> {
  try {
    const { supabase, user } = await requireAdmin();
    const { error } = await supabase
      .from("contact_messages")
      .update({ is_read: isRead })
      .eq("id", id);

    if (error) return { ok: false, error: error.message };

    await recordAuditLog(supabase, {
      actorEmail: user.email ?? "admin",
      action: "UPDATE",
      entity: "contact_messages",
      summary: `Tandai pesan ${isRead ? "sudah dibaca" : "belum dibaca"}`,
    });

    revalidatePath("/admin");
    revalidatePath("/admin/messages");
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Gagal memperbarui status.",
    };
  }
}

export async function deleteMessageAction(id: string): Promise<ActionResult> {
  try {
    const { supabase, user } = await requireAdmin();
    const { error } = await supabase
      .from("contact_messages")
      .delete()
      .eq("id", id);

    if (error) return { ok: false, error: error.message };

    await recordAuditLog(supabase, {
      actorEmail: user.email ?? "admin",
      action: "DELETE",
      entity: "contact_messages",
      summary: `Hapus pesan kontak (${id.slice(0, 8)})`,
    });

    revalidatePath("/admin");
    revalidatePath("/admin/messages");
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Gagal menghapus pesan.",
    };
  }
}
