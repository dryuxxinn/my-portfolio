"use client";

import { CheckCheck, Inbox, Mail, MailOpen, Reply, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  deleteMessageAction,
  markMessageReadAction,
} from "@/modules/messages/actions";
import type { ContactMessageItem } from "@/modules/messages/types";

export default function MessagesManager({
  messages,
}: {
  messages: ContactMessageItem[];
}) {
  const router = useRouter();
  const [busyId, setBusyId] = useState<string | null>(null);

  if (messages.length === 0) {
    return (
      <div className="admin-card text-center py-5" style={{ color: "#8ea1b5" }}>
        <div
          className="admin-kpi-icon mx-auto mb-3"
          style={{ width: 54, height: 54, borderRadius: 16 }}
        >
          <Inbox size={26} />
        </div>
        <div className="fw-medium text-white mb-1">Inbox Kosong</div>
        <div className="small">
          Belum ada pesan masuk dari halaman Contact.
        </div>
      </div>
    );
  }

  return (
    <div className="d-flex flex-column gap-3">
      {messages.map((msg) => (
        <div
          key={msg.id}
          className="admin-card"
          style={{
            borderColor: msg.is_read
              ? "rgba(255,255,255,0.09)"
              : "rgba(0, 242, 254, 0.42)",
            boxShadow: msg.is_read
              ? undefined
              : "inset 0 1px 0 rgba(255,255,255,0.14), 0 16px 40px rgba(0,0,0,0.34), 0 0 24px rgba(0,242,254,0.08)",
          }}
        >
          <div className="d-flex justify-content-between align-items-start flex-wrap gap-3 mb-2">
            <div>
              <div className="d-flex align-items-center gap-2 flex-wrap">
                {!msg.is_read && (
                  <span
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      background: "#00f2fe",
                      boxShadow: "0 0 10px #00f2fe",
                      display: "inline-block",
                    }}
                  />
                )}
                <h6 className="text-white fw-semibold mb-0">{msg.subject}</h6>
                {!msg.is_read && (
                  <span className="admin-nav-badge">Baru</span>
                )}
              </div>
              <div className="small mt-1" style={{ color: "#8ea1b5" }}>
                Dari: <strong className="text-light">{msg.name}</strong> (
                <a
                  href={`mailto:${msg.email}`}
                  className="text-info text-decoration-none"
                >
                  {msg.email}
                </a>
                ) · {new Date(msg.created_at).toLocaleString("id-ID")}
              </div>
            </div>

            <div className="d-flex gap-2 flex-wrap">
              <a
                href={`mailto:${msg.email}?subject=${encodeURIComponent(`Re: ${msg.subject}`)}`}
                className="admin-btn-glass"
              >
                <Reply size={14} />
                <span>Balas</span>
              </a>
              <button
                type="button"
                className="admin-btn-glass"
                disabled={busyId === msg.id}
                onClick={async () => {
                  setBusyId(msg.id);
                  await markMessageReadAction(msg.id, !msg.is_read);
                  setBusyId(null);
                  router.refresh();
                }}
              >
                {msg.is_read ? <Mail size={14} /> : <CheckCheck size={14} />}
                <span>
                  {msg.is_read ? "Belum Dibaca" : "Tandai Dibaca"}
                </span>
              </button>
              <button
                type="button"
                className="admin-btn-danger-glass"
                disabled={busyId === msg.id}
                onClick={async () => {
                  if (!confirm(`Hapus pesan dari "${msg.name}"?`)) return;
                  setBusyId(msg.id);
                  await deleteMessageAction(msg.id);
                  setBusyId(null);
                  router.refresh();
                }}
              >
                <Trash2 size={14} />
                <span>Hapus</span>
              </button>
            </div>
          </div>

          <div
            className="mt-3 p-3 rounded-3 small text-light"
            style={{
              whiteSpace: "pre-wrap",
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.06)",
            }}
          >
            <MailOpen size={14} className="text-info me-2 opacity-75" />
            {msg.message}
          </div>
        </div>
      ))}
    </div>
  );
}
