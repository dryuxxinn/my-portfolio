# Panduan Fase Migrasi, Batasan Scope, & Catatan Teknis

Dokumen ini merupakan panduan eksekusi bertahap dari [migration-architecture.md](./migration-architecture.md). Setiap fase memiliki **batasan scope yang ketat** agar proses migrasi tetap terkendali, tidak mengubah tampilan publik sedikit pun, dan mudah diverifikasi sebelum lanjut ke fase berikutnya.

---

## Aturan Umum (Berlaku di Semua Fase)

- **Aturan Emas UI**: Dilarang mengubah layout, warna, ukuran font, spacing, animasi, atau class Bootstrap pada halaman publik (`/` , `/about`, `/project`, `/project/[slug]`, `/contact`).
- **Jangan Lompat Fase**: Jangan mulai integrasi Supabase sebelum Fase 1 lulus cek visual 100% identik. Jangan bangun `/admin` sebelum halaman publik sudah membaca data dari Supabase dengan benar.
- **Git Hygiene**: Commit minimal 1 kali setiap selesai 1 fase dengan pesan commit yang jelas (contoh: `feat: complete phase 1 ui porting to nextjs`).

---

## Fase 1 — Inisialisasi Next.js & Porting UI (100% Identik)

### Tujuan
Memindahkan seluruh tampilan HTML statis ke Next.js App Router menggunakan data statis/hardcoded terlebih dahulu, hingga tampilan di browser **identik 100%** dengan versi HTML lama.

### Batasan Scope (Agar Tidak Melebar)
- **BOLEH**: Setup Next.js, memindahkan `assets/`, membuat komponen Header/Footer/halaman publik, menginisialisasi vendor JS (`AOS`, `Typed.js`, `Swiper`, `GLightbox`, `Bootstrap`).
- **DILARANG di fase ini**:
  - Memasang Supabase client / membuat query database.
  - Membangun halaman `/admin`.
  - Mengubah CSS publik atau mengonversi class Bootstrap ke Tailwind.

### Daftar Pekerjaan & Deliverables
1. Inisialisasi project Next.js (TypeScript + App Router) dengan struktur `src/app/(public)/...`.
2. Pindahkan `assets/` (CSS, vendor, gambar, sertifikat) dan `CV Bergas Ardiansyah.pdf` ke `public/`.
3. Hapus ketergantungan `<base href="/">` dan link Cloudflare `/cdn-cgi/l/email-protection` (ganti ke `mailto:` biasa).
4. Buat stylesheet terpisah untuk inline `<style>` dari:
   - `index.html` → `src/styles/home.css`
   - `project.html` → `src/styles/project.css`
   - `contact.html` → `src/styles/contact.css`
   - `wazuh.html` (template detail) → `src/styles/project-details.css`
5. Buat komponen publik:
   - `Header.tsx` (navigasi aktif otomatis pakai `usePathname()`)
   - `Footer.tsx`
   - `VendorInit.tsx` (handle `AOS.init`, hilangkan `#preloader`, mobile nav toggle, tombol `#scroll-top`)
   - `TypedText.tsx` (inisialisasi `Typed.js` di Hero)
   - `ProjectGallery.tsx` (inisialisasi `Swiper` + `GLightbox` di halaman detail project)
6. Porting 5 route publik dengan data awal sesuai HTML sekarang:
   - `/` (Home)
   - `/about` (About & Certificates)
   - `/project` (Daftar 7 project)
   - `/project/[slug]` (Template detail untuk 7 project)
   - `/contact` (Contact Info & Social Media)

### Catatan Teknis Khusus Fase 1
- Perhatikan class `<body>` per halaman (`index-page`, `portfolio-page`, `contact-page`, `portfolio-details-page`) karena `main.css` bisa bergantung pada class tersebut.
- Pada navigasi Next.js (`<Link>`), `AOS.refresh()` dan re-init `GLightbox` wajib dipanggil saat route berubah agar animasi tidak hilang dan lightbox tetap bisa diklik.
- Bootstrap Accordion di halaman detail project pastikan tetap berfungsi (bisa via Bootstrap JS bundle di `useEffect` atau state React yang meniru class `collapsed` & `show`).

### Kriteria Selesai (Definition of Done)
- [ ] Semua 5 route publik berjalan tanpa error console & hydration warning.
- [ ] Perbandingan visual side-by-side (desktop & mobile) antara versi HTML lama dan Next.js identik.
- [ ] Semua interaksi jalan: Typed.js, animasi AOS, mobile navbar, Swiper slider, GLightbox zoom, Accordion detail project, link CV PDF.

---

## Fase 2 — Setup Supabase, Keamanan (RLS), Storage, & Seeding

### Tujuan
Menyiapkan backend database dan storage di Supabase yang aman, terstruktur, dan sudah terisi seluruh data portfolio saat ini.

### Batasan Scope (Agar Tidak Melebar)
- **BOLEH**: Membuat project Supabase, menjalankan SQL schema, mengonfigurasi RLS, membuat Storage bucket, upload aset media, menulis & menjalankan script seed.
- **DILARANG di fase ini**:
  - Mengubah komponen UI publik.
  - Membangun form CRUD `/admin`.

### Daftar Pekerjaan & Deliverables
1. Buat project Supabase baru dan simpan `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, dan `SUPABASE_SERVICE_ROLE_KEY` (khusus script seed lokal, jangan pernah di-expose ke client) di `.env.local`.
2. Simpan file migrasi SQL di `supabase/migrations/001_init_schema.sql` berisi:
   - 7 tabel: `profile_settings`, `experiences`, `educations`, `skills`, `tools`, `certificates`, `projects`.
   - Aktifkan RLS pada ke-7 tabel + buat policy `SELECT` publik dan `ALL` khusus `authenticated`.
3. Setup Supabase Auth:
   - Matikan *Allow new users to sign up*.
   - Buat 1 akun admin melalui Supabase Dashboard.
4. Setup Supabase Storage:
   - Buat bucket `portfolio-media` (public read, authenticated write).
   - Upload seluruh gambar profil, thumbnail & galeri project, sertifikat, icon lokal (`snort.svg`), dan `CV Bergas Ardiansyah.pdf`.
5. Buat script seed (`scripts/seed.ts`) untuk memasukkan seluruh data dari HTML saat ini ke 7 tabel di Supabase (termasuk 7 project, 3 experience, 2 education, 8 skills, 11 tools, 9+ certificates).

### Catatan Teknis Khusus Fase 2
- Pastikan `.env.local` masuk ke `.gitignore` agar kredensial Supabase tidak pernah ter-commit ke Git.
- Rapikan slug project `wazuh-suricata-integtration.html` menjadi `wazuh-suricata-integration` di database (link lama tetap aman karena nanti di-redirect di Fase 5).
- Cek ulang setiap URL gambar hasil upload di Storage agar tidak ada broken image (terutama nama file yang mengandung spasi seperti `Wazuh 1.webp` atau `Internship Certificate.webp` — sebaiknya rename rapi saat upload ke Storage).

### Kriteria Selesai (Definition of Done)
- [ ] Ke-7 tabel terbentuk dan terisi lengkap sesuai konten HTML lama.
- [ ] Tes query dengan `anon` key: bisa `SELECT`, **ditolak (401/403)** saat mencoba `INSERT/UPDATE/DELETE`.
- [ ] Seluruh gambar & PDF di bucket `portfolio-media` dapat diakses via URL publik.

---

## Fase 3 — Integrasi Halaman Publik dengan Supabase

### Tujuan
Mengganti seluruh data hardcoded di halaman publik Next.js agar diambil secara dinamis dari Supabase menggunakan Server Components, tanpa mengubah tampilan sedikit pun.

### Batasan Scope (Agar Tidak Melebar)
- **BOLEH**: Membuat Supabase Server Client, membuat fungsi query data (`src/lib/queries.ts`), menyambungkan ke 5 route publik, menambahkan `generateMetadata()` dan `notFound()`.
- **DILARANG di fase ini**:
  - Membangun halaman `/admin`.
  - Mengubah struktur HTML/CSS halaman publik.

### Daftar Pekerjaan & Deliverables
1. Buat `src/lib/supabase/server.ts` dan `src/lib/supabase/client.ts` menggunakan `@supabase/ssr`.
2. Buat layer query terpusat (`src/lib/queries.ts`):
   - `getProfileSettings()`
   - `getHomeData()` (profile, featured experiences, featured educations, home tools, featured projects)
   - `getAboutData()` (educations, skills, tools, experiences, certificates grouped by category)
   - `getPublishedProjects()`
   - `getProjectBySlug(slug)`
3. Sambungkan seluruh halaman di `src/app/(public)/` ke fungsi query di atas.
4. Implementasikan dynamic SEO metadata (`generateMetadata`) per halaman dan per `/project/[slug]`.
5. Tangani slug tidak ditemukan dengan `notFound()`.

### Catatan Teknis Khusus Fase 3
- Gunakan `Promise.all()` di halaman seperti `/` dan `/about` agar query ke beberapa tabel berjalan paralel (tidak waterfall/lambat).
- Pastikan daftar `images.remotePatterns` di `next.config.ts` sudah mendaftarkan domain Supabase Storage (`*.supabase.co`) jika menggunakan `next/image`, atau tetap gunakan `<img>` standar agar 100% cocok dengan CSS `img-fluid` Bootstrap.

### Kriteria Selesai (Definition of Done)
- [ ] Mengubah teks/gambar langsung di Supabase Table Editor otomatis tercermin di halaman publik.
- [ ] Tampilan tetap 100% identik dengan Fase 1 dan versi HTML statis.
- [ ] Halaman `/project/slug-tidak-ada` mengembalikan halaman 404 dengan rapi.

---

## Fase 4 — Pembangunan Panel `/admin` CMS

### Tujuan
Membangun dashboard admin pribadi yang aman untuk mengelola seluruh konten portfolio (CRUD teks, urutan, status publish/featured, dan upload gambar/CV) tanpa perlu menyentuh kode atau dashboard Supabase lagi.

### Batasan Scope (Agar Tidak Melebar)
- **BOLEH**: Auth login/logout, middleware proteksi `/admin`, form CRUD 7 entitas, uploader ke Supabase Storage, dan pemanggilan `revalidatePath()`.
- **DILARANG di fase ini**:
  - Menambah fitur yang tidak ada di tampilan publik (misalnya sistem komentar, multi-user role, analytics kompleks).
  - Membiarkan CSS `/admin` bocor ke halaman publik.

### Daftar Pekerjaan & Deliverables
1. Implementasi `src/middleware.ts` untuk memproteksi semua route `/admin/*` (redirect ke `/admin/login` jika belum login).
2. Buat `/admin/login` (email + password via Supabase Auth).
3. Buat halaman pengelolaan konten di `/admin`:
   - `/admin/profile` — Edit nama, bio, `typed_roles`, kontak, social links, upload foto profil & file CV PDF.
   - `/admin/resume` — CRUD `experiences`, `educations`, `skills`, dan `tools` (termasuk toggle `show_on_home` & `sort_order`).
   - `/admin/certificates` — CRUD `certificates` (pilih kategori `course` / `workshop` + upload gambar sertifikat).
   - `/admin/projects` — CRUD `projects` (slug, metadata, upload thumbnail & multiple gallery images, tech stack, dynamic accordion items, features list, CTA links, toggle `is_featured` & `is_published`).
4. Buat Server Actions untuk setiap mutasi data yang otomatis memanggil `revalidatePath()` pada route publik terkait (`/` , `/about`, `/project`, `/project/[slug]`, `/contact`).

### Catatan Teknis Khusus Fase 4
- Validasi tipe & ukuran file saat upload media (misalnya hanya `image/webp`, `image/png`, `image/jpeg`, `image/svg+xml`, dan `application/pdf` untuk CV).
- Saat menghapus item (project/sertifikat) atau mengganti gambar, hapus juga file lama di Supabase Storage agar storage tidak penuh oleh file orphan.

### Kriteria Selesai (Definition of Done)
- [ ] Akses `/admin` tanpa login otomatis di-redirect ke `/admin/login`.
- [ ] Bisa login, tambah/edit/hapus data di semua 7 entitas, dan upload gambar/CV.
- [ ] Perubahan yang disimpan di `/admin` langsung tampil di halaman publik secara instan (via `revalidatePath`).

---

## Fase 5 — Kebersihan Repo, Redirect SEO, Verifikasi, & Deploy

### Tujuan
Membersihkan file sampah/berisiko dari repo lama, memasang redirect URL `.html`, melakukan audit akhir (visual + keamanan), dan men-deploy ke production.

### Batasan Scope (Agar Tidak Melebar)
- **BOLEH**: Cleanup file lama, konfigurasi `next.config.ts` redirects & security headers, build check, deploy, smoke test production.
- **DILARANG di fase ini**:
  - Menambah fitur baru di luar rencana.

### Daftar Pekerjaan & Deliverables
1. Hapus file/folder legacy yang tidak terpakai dan berisiko keamanan:
   - `ICEcoder/`
   - `index.nginx-debian.html`
   - `starter-page.html`
   - `griya-indah-wifi-topology.html` (0 byte)
   - `forms/contact.php` (template placeholder)
2. Pasang `redirects()` di `next.config.ts` untuk seluruh URL `.html` lama (termasuk typo `/wazuh-suricata-integtration.html` → `/project/wazuh-suricata-integration`).
3. Tambahkan HTTP Security Headers di `next.config.ts` (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`).
4. Jalankan `npm run build` dan pastikan zero TypeScript/ESLint/build error.
5. Deploy ke Vercel (atau VPS + Docker/Nginx) dan set seluruh environment variables di server production.
6. Verifikasi production checklist:
   - Cek semua halaman publik (desktop & mobile) + uji semua link eksternal & CV PDF.
   - Cek redirect URL `.html` lama.
   - Cek keamanan `/admin` dan RLS Supabase.

### Kriteria Selesai (Definition of Done)
- [ ] Production live dengan HTTPS, tanpa error console dan tanpa broken link/image.
- [ ] Tampilan 100% identik dengan portfolio statis sebelumnya.
- [ ] Pemilik bisa update seluruh konten portfolio secara mandiri lewat `/admin`.
