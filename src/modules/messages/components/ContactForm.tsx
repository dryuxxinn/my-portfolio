"use client";

import { useState, type FormEvent } from "react";
import { submitContactMessageAction } from "@/modules/messages/actions";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "danger";
    text: string;
  } | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    setStatus(null);

    const res = await submitContactMessageAction({
      name,
      email,
      subject,
      message,
      honeypot,
    });

    setSending(false);
    if (res.ok) {
      setStatus({
        type: "success",
        text: "Pesan kamu berhasil terkirim! Terima kasih sudah menghubungi saya.",
      });
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } else {
      setStatus({
        type: "danger",
        text: res.error ?? "Gagal mengirim pesan. Coba lagi nanti.",
      });
    }
  };

  return (
    <div
      className="contact-info-card glow-cyan mt-4"
      data-aos="fade-up"
      data-aos-delay="250"
    >
      <h3>Kirim Pesan Langsung</h3>
      <p>Punya proyek jaringan, keamanan sistem, atau tawaran kolaborasi? Tulis pesan di bawah.</p>

      {status && (
        <div className={`alert alert-${status.type} py-2 small mb-3`}>
          {status.text}
        </div>
      )}

      <form onSubmit={handleSubmit} className="contact-direct-form">
        {/* Honeypot anti-spam field */}
        <input
          type="text"
          name="website"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
          style={{ display: "none" }}
          aria-hidden="true"
        />

        <div className="row g-3">
          <div className="col-md-6">
            <input
              type="text"
              className="contact-input"
              placeholder="Nama Lengkap"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div className="col-md-6">
            <input
              type="email"
              className="contact-input"
              placeholder="Alamat Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="col-12">
            <input
              type="text"
              className="contact-input"
              placeholder="Subjek"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              required
            />
          </div>
          <div className="col-12">
            <textarea
              className="contact-input"
              rows={4}
              placeholder="Tulis pesan kamu di sini..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            />
          </div>
          <div className="col-12">
            <button
              type="submit"
              className="btn-custom btn-cyan-glow"
              disabled={sending}
            >
              {sending ? "Mengirim..." : "Kirim Pesan"}{" "}
              <i className="bi bi-send ms-2"></i>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
