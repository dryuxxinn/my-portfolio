# Rancangan Migrasi Portfolio ke Next.js + Supabase

Dokumen ini berisi rancangan arsitektur, skema database, keamanan, dan tahapan migrasi website portfolio **Bergas Ahmad Ardiansyah** dari static HTML menjadi web dinamis berbasis **Next.js (App Router)** dan **Supabase** dengan prinsip **0% perubahan tampilan** pada halaman publik.

---

## 1. Prinsip "Zero Visual Change"

Agar tampilan publik tetap 100% identik dengan versi HTML saat ini:

1. **Pertahankan CSS Asli**:
   - Pindahkan seluruh folder `assets/` (`assets/css/main.css`, `assets/vendor/*`, `assets/img/*`, `assets/Certificate/*`) ke `public/assets/` atau import stylesheet langsung di Next.js tanpa mengonversi halaman publik ke Tailwind CSS.
   - Pindahkan inline `<style>` dari masing-masing halaman (`index.html`, `about.html`, `project.html`, `contact.html`, dan halaman detail project) ke file CSS khusus per halaman/komponen tanpa mengubah rule CSS-nya.
2. **Pertahankan Struktur DOM & Class**:
   - Semua class Bootstrap (`col-lg-6`, `glass-card`, `bg-glow orb-1`, `portfolio-card`, `accordion`, dll.) dan class `<body>` (`index-page`, `portfolio-page`, `contact-page`, `portfolio-details-page`) dipertahankan sama persis.
3. **Inisialisasi Vendor JS di Client Component**:
   - Library interaktif (`AOS`, `Typed.js`, `Swiper`, `GLightbox`, `Bootstrap JS`) diinisialisasi menggunakan `useEffect` pada Client Component (`VendorInit.tsx` / komponen terkait) agar tetap bekerja mulus saat navigasi client-side (`<Link>`) dan menghindari `#preloader` macet.
4. **Isolasi Styling `/admin`**:
   - Halaman CMS `/admin` menggunakan layout terpisah (`app/admin/layout.tsx`) sehingga styling panel admin tidak pernah memengaruhi tampilan publik.

---

## 2. Arsitektur Sistem & Routing

```mermaid
flowchart LR
    Visitor["Pengunjung Web"] --> Public["Next.js Public Pages (SSR / ISR)"]
    Admin["Admin (Owner)"] --> Dashboard["/admin CMS (Supabase Auth)"]
    Public -->|"Read (Anon Key + RLS)"| DB[("Supabase PostgreSQL")]
    Public -->|"Load Media & CV"| Storage["Supabase Storage"]
    Dashboard -->|"CRUD (Authenticated + RLS)"| DB
    Dashboard -->|"Upload Media & CV"| Storage
    Dashboard -->|"revalidatePath()"| Public
```

### Mapping Route

| File Statis Lama | Route Next.js Baru | Keterangan |
|---|---|---|
| `index.html` | `/` (`app/(public)/page.tsx`) | Hero, Snippet Experience & Education, Featured Projects, CTA |
| `about.html` | `/about` (`app/(public)/about/page.tsx`) | Education, Core Skills, Tools & Tech Stack, Experience, Certificates |
| `project.html` | `/project` (`app/(public)/project/page.tsx`) | Katalog semua project |
| `wazuh.html`, `casaos.html`, `nextcloud-docker.html`, `owncloud.html`, `mikrotik-captive-portal.html`, `self-hosted-blog.html`, `wazuh-suricata-integtration.html` | `/project/[slug]` (`app/(public)/project/[slug]/page.tsx`) | 1 template dinamis berbasis `slug` |
| `contact.html` | `/contact` (`app/(public)/contact/page.tsx`) | Info kontak & social media dinamis (sekaligus perbaikan link email Cloudflare) |
| *(Baru)* | `/admin` (`app/admin/...`) | Panel CMS pribadi (Login + CRUD seluruh konten) |

### Redirect URL Lama (`next.config.ts`)

Tambahkan permanent redirect (`301`) agar link lama yang sudah tersebar di CV/LinkedIn tetap bisa diakses:
- `/index.html` → `/`
- `/about.html` → `/about`
- `/project.html` → `/project`
- `/contact.html` → `/contact`
- `/wazuh.html` → `/project/wazuh`
- `/casaos.html` → `/project/casaos`
- `/nextcloud-docker.html` → `/project/nextcloud-docker`
- `/owncloud.html` → `/project/owncloud`
- `/mikrotik-captive-portal.html` → `/project/mikrotik-captive-portal`
- `/self-hosted-blog.html` → `/project/self-hosted-blog`
- `/wazuh-suricata-integtration.html` → `/project/wazuh-suricata-integration`

---

## 3. Struktur Folder Next.js (Modular Monolith)

```text
src/
├── app/                            # Thin routing & composition layer
│   ├── (public)/
│   │   ├── layout.tsx              # Header, bg-glow orbs, scroll-top, VendorInit
│   │   ├── page.tsx                # Home (compose profile + resume + projects)
│   │   ├── about/page.tsx          # About (compose profile + resume + certificates)
│   │   ├── project/
│   │   │   ├── page.tsx            # Katalog project
│   │   │   └── [slug]/page.tsx     # Detail project dinamis
│   │   └── contact/page.tsx        # Contact
│   ├── admin/
│   │   ├── layout.tsx              # Layout terisolasi .admin-shell
│   │   ├── login/page.tsx          # Supabase Auth login
│   │   ├── page.tsx                # Dashboard overview
│   │   ├── profile/page.tsx        # ProfileForm
│   │   ├── resume/page.tsx         # ResumeManager
│   │   ├── certificates/page.tsx   # CertificatesManager
│   │   └── projects/page.tsx       # ProjectsManager
│   └── layout.tsx                  # Root layout + vendor CSS/JS
├── modules/                        # Domain-driven vertical slices
│   ├── media/                      # Storage service, upload action, MediaUploader
│   ├── profile/                    # types, fallback, repository, actions, ProfileForm
│   ├── resume/                     # types, fallback, repository, actions, ResumeManager
│   ├── certificates/               # types, fallback, repository, actions, CertificatesManager
│   └── projects/                   # types, fallback, repository, actions, Gallery/Accordion/Manager
├── shared/                         # Cross-cutting infra (zero dependency ke modules/)
│   ├── components/
│   │   ├── admin/AdminSidebar.tsx
│   │   └── public/                 # Header, Footer, TypedText, VendorInit
│   └── lib/
│       ├── supabase/               # client.ts & server.ts
│       ├── auth.ts                 # requireAdmin()
│       ├── revalidate.ts           # revalidatePortfolio()
│       └── action-result.ts        # ActionResult<T>
├── styles/                         # CSS asli publik + admin.css terisolasi
└── middleware.ts                   # Session refresh & proteksi /admin/*
```

---

## 4. Rancangan Database Supabase (PostgreSQL)

### Daftar Tabel

1. **`profile_settings`** *(Singleton — 1 baris)*: Identitas utama, hero bio, `typed_roles`, foto profil, link CV, info kontak, link sosmed, dan CTA.
2. **`experiences`**: Pengalaman kerja/magang (`short_summary` untuk Home, `highlights` array untuk bullet points di About).
3. **`educations`**: Riwayat pendidikan (`show_on_home` untuk snippet Home).
4. **`skills`**: Daftar *Core Skills* di halaman About.
5. **`tools`**: Daftar *Tools & Tech Stack* (`show_on_home` untuk badge cyan di Home vs icon grid di About).
6. **`certificates`**: Sertifikat kategori `course` dan `workshop`.
7. **`projects`**: Seluruh data project (card Home, card `/project`, galeri, tech stack, accordion detail, daftar fitur, dan tombol CTA).

### Skema SQL Siap Pakai

```sql
-- 1. Profile Settings (Singleton)
create table public.profile_settings (
  id int primary key default 1 check (id = 1),
  full_name text not null,
  brand_logo text not null default 'BAA',
  typed_roles text[] not null default '{}',
  hero_bio text not null,
  profile_image_url text,
  cv_pdf_url text,
  location text,
  whatsapp_number text,
  email text,
  github_url text,
  linkedin_url text,
  instagram_url text,
  blog_url text,
  cta_title text,
  cta_subtitle text,
  updated_at timestamptz not null default now()
);

-- 2. Experiences
create table public.experiences (
  id uuid primary key default gen_random_uuid(),
  role text not null,
  company text not null,
  period text not null,
  short_summary text,
  highlights text[] not null default '{}',
  show_on_home boolean not null default false,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- 3. Educations
create table public.educations (
  id uuid primary key default gen_random_uuid(),
  institution text not null,
  major text not null,
  period text not null,
  description text,
  show_on_home boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- 4. Core Skills
create table public.skills (
  id uuid primary key default gen_random_uuid(),
  description text not null,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- 5. Tools & Tech Stack
create table public.tools (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  icon_url text not null,
  show_on_home boolean not null default false,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- 6. Certificates
create table public.certificates (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  issuer text not null,
  category text not null check (category in ('course', 'workshop', 'volunteer')),
  image_url text not null,
  credential_url text,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- 7. Projects
create table public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  short_title text not null,
  short_description text not null,
  subtitle text not null,
  category_badge text not null,
  project_date text not null,
  client_or_context text not null,
  thumbnail_url text not null,
  gallery_urls text[] not null default '{}',
  tech_stack text[] not null default '{}',
  lead_description text not null,
  accordions jsonb not null default '[]'::jsonb,
  features_title text not null default 'Fitur Utama',
  features text[] not null default '{}',
  primary_cta_label text,
  primary_cta_url text,
  secondary_cta_label text,
  secondary_cta_url text,
  is_featured boolean not null default false,
  is_published boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
```

---

## 5. Keamanan: Row Level Security (RLS), Auth, & Storage

### Row Level Security (RLS)
- Aktifkan RLS di semua 7 tabel.
- **Public Read**: `SELECT` diizinkan untuk role `anon` dan `authenticated` (khusus `projects`, filter `is_published = true` untuk `anon`).
- **Admin Write**: `INSERT`, `UPDATE`, `DELETE` hanya diizinkan untuk `authenticated` (dengan catatan *public signup* dimatikan di Supabase Auth).

```sql
-- Contoh policy untuk semua tabel (ulangi untuk setiap tabel)
alter table public.projects enable row level security;

create policy "Public read published projects"
  on public.projects for select
  using (is_published = true or auth.role() = 'authenticated');

create policy "Admin full access projects"
  on public.projects for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');
```

### Auth Hardening
- Nonaktifkan **Allow new users to sign up** pada dashboard Supabase Auth.
- Buat hanya 1 akun admin melalui dashboard Supabase.
- Proteksi semua route `/admin/*` (kecuali `/admin/login`) menggunakan `src/middleware.ts`.

### Supabase Storage
- Buat bucket public: `portfolio-media`.
- Struktur folder di dalam bucket:
  - `profile/` — foto profil
  - `cv/` — file `CV Bergas Ardiansyah.pdf`
  - `projects/` — thumbnail & galeri project
  - `certificates/` — gambar sertifikat
  - `tools/` — icon tools lokal (mis. `snort.svg`)
- Storage Policy: `SELECT` public, `INSERT / UPDATE / DELETE` hanya `authenticated`.

---

## 6. Strategi Rendering & Performa

- **Server Components** untuk seluruh halaman publik (`/` , `/about`, `/project`, `/project/[slug]`, `/contact`) agar HTML langsung ter-render dari server (SEO optimal, bebas loading spinner kosong).
- **On-Demand Revalidation**: Setiap operasi simpan/ubah/hapus di `/admin` memanggil `revalidatePath()` pada route terkait (`/` , `/about`, `/project`, `/project/[slug]`, `/contact`). Hasilnya web secepat situs statis namun selalu sinkron dengan database.

---

## 7. Roadmap Migrasi

Detail batasan scope, deliverables, catatan teknis, dan kriteria selesai (*Definition of Done*) tiap fase tersedia di [migration-phases.md](./migration-phases.md).

- [x] **Fase 1 — Inisialisasi & Porting UI**: Setup Next.js App Router, pindahkan `assets/` & CSS asli, porting semua halaman HTML ke komponen React, verifikasi visual 100% identik.
- [x] **Fase 2 — Setup Supabase & Seeding**: Jalankan skema SQL, aktifkan RLS, buat bucket `portfolio-media`, upload media existing, dan jalankan script seed data dari konten HTML saat ini.
- [x] **Fase 3 — Integrasi Data Dinamis**: Ganti seluruh konten hardcoded di halaman publik dengan query Supabase Server Client.
- [x] **Fase 4 — Pembangunan `/admin` CMS**: Implementasi login Supabase Auth, middleware proteksi, form CRUD untuk seluruh tabel, media uploader, dan `revalidatePath()`.
- [x] **Fase 5 — Kebersihan, Verifikasi, & Deploy**: Hapus file lama/tidak terpakai (`ICEcoder/`, `index.nginx-debian.html`, `starter-page.html`, `griya-indah-wifi-topology.html`), pasang redirect URL `.html`, verifikasi side-by-side, dan deploy ke production (Vercel / VPS Docker).
