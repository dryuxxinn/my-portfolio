# Summary Remediasi & Upgrade Portfolio (`cms-port`)

Dokumen ini merangkum seluruh temuan yang **sudah diremediasi** serta daftar langkah manual di `/admin` / Supabase untuk portfolio **Bergas Ahmad Ardiansyah** (Next.js Modular Monolith + Supabase).

---

## 1. Remediasi & Upgrade yang Sudah Selesai

- [x] **Keamanan Root Directory**: Menghapus `ICEcoder/`, `forms/contact.php`, `index.nginx-debian.html`, `starter-page.html`, dan `griya-indah-wifi-topology.html`.
- [x] **Perbaikan Link Email Cloudflare**: Mengganti `/cdn-cgi/l/email-protection` menjadi `mailto:` dinamis dari Supabase.
- [x] **Migrasi ke Next.js 15 (App Router) + Supabase**: 7 tabel utama + 3 tabel baru (`contact_messages`, `analytics_events`, `audit_logs`) dilindungi RLS dan Middleware `/admin/*`.
- [x] **Refactor ke Modular Monolith**: `src/shared/` (0 import ke `src/modules/`), 9 modul domain (`profile`, `resume`, `certificates`, `projects`, `media`, `terminal`, `messages`, `analytics`, `audit`), dan thin routing layer di `src/app/`.
- [x] **Perbaikan Bug CSS `/about` & `/project`**: Stylesheet di-scope per halaman agar tidak bocor + tinggi card `/project` seragam.
- [x] **Optimasi Performa**: Google Fonts 54 → 11 varian, hapus `bootstrap.bundle.min.js`, lazy-load `swiper` & `typed.js`, React `cache()`, `loading="lazy"`, dan payload HTML turun `-30%` s/d `-49%`.
- [x] **P1 — Lenis Smooth Scroll + Upgrade Footer + Filter `/project`**: Smooth-scroll `lenis` (`lerp: 0.09`), Footer bergaya ambient glow orbs + grid `4+2+6` + micro-label kontak (tanpa logo `BAA.`, 100% dinamis), serta filter kategori & search di `/project`.
- [x] **P2 — Security Hardening & SEO**: Header **CSP** di `next.config.ts`, `robots.ts`, `sitemap.ts`, JSON-LD `Person` Schema, Dynamic OG Image per `/project/[slug]`, dan **Audit Log** di `/admin`.
- [x] **P3 — Interaksi & DevOps**: Contact Form (`/contact`) + Inbox `/admin/messages` + notifikasi Telegram Bot opsional, Analytics Views & CV Downloads di Dashboard `/admin`, `Dockerfile` multi-stage, dan `.github/workflows/ci.yml`.

---

## 2. Sisa Langkah Manual (Di Supabase Dashboard & `/admin`)

- [ ] **Jalankan Migrasi SQL di Supabase SQL Editor**:
  - [002_footer_settings.sql](../supabase/migrations/002_footer_settings.sql) (kolom footer dinamis)
  - [003_messages_analytics_audit.sql](../supabase/migrations/003_messages_analytics_audit.sql) (`contact_messages`, `analytics_events`, `audit_logs`)
- [ ] **Aktifkan MFA / 2FA (TOTP)** untuk akun admin di Supabase Auth Dashboard.
- [ ] **Upload Foto Profil Asli di `/admin/profile`** (menggantikan path lama `profile.png`).
- [ ] **Kompres `blog.png` (`1.6 MB` → WebP `< 100 KB`)** dan ganti via `/admin/projects`.
- [ ] **Rapikan Project `mikrotik-captive-portal` & Hapus `portfolio-12.webp`** lewat `/admin/projects`.
- [ ] **(Opsional)** Isi `TELEGRAM_BOT_TOKEN` & `TELEGRAM_CHAT_ID` di `.env.local` / Vercel agar tiap pesan baru di `/contact` langsung masuk ke Telegram kamu.
- [ ] **(Opsional)** Hapus folder `sin/` jika tidak lagi digunakan.
