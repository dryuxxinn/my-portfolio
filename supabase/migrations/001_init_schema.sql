-- ============================================================================
-- Portfolio CMS - Initial Schema, Row Level Security (RLS), & Storage Policies
-- Jalankan file ini di Supabase Dashboard -> SQL Editor
-- ============================================================================

-- 1. Profile Settings (Singleton - 1 row)
create table if not exists public.profile_settings (
  id int primary key default 1 check (id = 1),
  full_name text not null,
  brand_logo text not null default 'BAA',
  typed_roles text[] not null default '{}',
  hero_bio text not null,
  profile_image_url text not null,
  cv_pdf_url text not null,
  location text not null,
  whatsapp_number text not null,
  whatsapp_display text not null,
  email text not null,
  github_url text not null,
  github_username text not null,
  linkedin_url text not null,
  linkedin_display text not null,
  instagram_url text not null,
  instagram_username text not null,
  blog_url text not null,
  cta_title text not null,
  cta_subtitle text not null,
  updated_at timestamptz not null default now()
);

-- 2. Experiences
create table if not exists public.experiences (
  id uuid primary key default gen_random_uuid(),
  role text not null,
  home_role text,
  company text not null,
  period text not null,
  short_summary text not null default '',
  highlights text[] not null default '{}',
  show_on_home boolean not null default false,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- 3. Educations
create table if not exists public.educations (
  id uuid primary key default gen_random_uuid(),
  institution text not null,
  home_institution text,
  major text not null,
  home_major text,
  period text not null,
  description text not null default '',
  show_on_home boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- 4. Core Skills
create table if not exists public.skills (
  id uuid primary key default gen_random_uuid(),
  description text not null,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- 5. Tools & Tech Stack
create table if not exists public.tools (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  icon_url text not null,
  show_on_home boolean not null default false,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- 6. Certificates
create table if not exists public.certificates (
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
create table if not exists public.projects (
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
  thumbnail_grid_urls text[] not null default '{}',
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

-- ============================================================================
-- Row Level Security (RLS)
-- Pastikan "Allow new users to sign up" dimatikan di Supabase Auth Dashboard
-- ============================================================================

alter table public.profile_settings enable row level security;
alter table public.experiences enable row level security;
alter table public.educations enable row level security;
alter table public.skills enable row level security;
alter table public.tools enable row level security;
alter table public.certificates enable row level security;
alter table public.projects enable row level security;

-- Public Read Policies
create policy "Public read profile_settings"
  on public.profile_settings for select
  using (true);

create policy "Public read experiences"
  on public.experiences for select
  using (true);

create policy "Public read educations"
  on public.educations for select
  using (true);

create policy "Public read skills"
  on public.skills for select
  using (true);

create policy "Public read tools"
  on public.tools for select
  using (true);

create policy "Public read certificates"
  on public.certificates for select
  using (true);

create policy "Public read published projects"
  on public.projects for select
  using (is_published = true or auth.role() = 'authenticated');

-- Admin Full Access Policies (Authenticated Only)
create policy "Admin manage profile_settings"
  on public.profile_settings for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

create policy "Admin manage experiences"
  on public.experiences for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

create policy "Admin manage educations"
  on public.educations for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

create policy "Admin manage skills"
  on public.skills for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

create policy "Admin manage tools"
  on public.tools for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

create policy "Admin manage certificates"
  on public.certificates for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

create policy "Admin manage projects"
  on public.projects for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

-- ============================================================================
-- Supabase Storage Bucket & Policies
-- ============================================================================

insert into storage.buckets (id, name, public)
values ('portfolio-media', 'portfolio-media', true)
on conflict (id) do nothing;

create policy "Public read portfolio-media"
  on storage.objects for select
  using (bucket_id = 'portfolio-media');

create policy "Admin upload portfolio-media"
  on storage.objects for insert
  with check (bucket_id = 'portfolio-media' and auth.role() = 'authenticated');

create policy "Admin update portfolio-media"
  on storage.objects for update
  using (bucket_id = 'portfolio-media' and auth.role() = 'authenticated')
  with check (bucket_id = 'portfolio-media' and auth.role() = 'authenticated');

create policy "Admin delete portfolio-media"
  on storage.objects for delete
  using (bucket_id = 'portfolio-media' and auth.role() = 'authenticated');
