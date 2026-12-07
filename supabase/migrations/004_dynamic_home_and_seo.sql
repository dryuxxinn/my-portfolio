-- ============================================================================
-- Migration 004: 100% Dynamic Homepage (Expertise Pillars, Hero Badges, Stat #4, SEO, Terminal Prompt)
-- Jalankan di Supabase Dashboard -> SQL Editor
-- ============================================================================

-- 1. Tambah kolom SEO, Hero Floating Cards, Stat #4, & Terminal Prompt di profile_settings
alter table public.profile_settings
  add column if not exists seo_title text,
  add column if not exists seo_description text,
  add column if not exists hero_badges jsonb not null default '[
    {"icon":"bi-ubuntu","label":"Ubuntu","position":"ubuntu"},
    {"icon":"bi-code-slash","label":"Code","position":"code"},
    {"icon":"bi-shield-check","label":"Security","position":"creativity"}
  ]'::jsonb,
  add column if not exists stat_highlight_value text not null default '24/7',
  add column if not exists stat_highlight_label text not null default 'SecOps & Infra Focus',
  add column if not exists terminal_prompt text not null default 'bergas@sec-lab';

-- 2. Tabel Core Expertise (4 Pilar di Homepage)
create table if not exists public.expertise_pillars (
  id uuid primary key default gen_random_uuid(),
  icon text not null default 'bi-shield-shaded',
  title text not null,
  description text not null,
  tags text[] not null default '{}',
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

alter table public.expertise_pillars enable row level security;

create policy "Public read expertise_pillars"
  on public.expertise_pillars for select
  using (true);

create policy "Admin manage expertise_pillars"
  on public.expertise_pillars for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

-- 3. Seed otomatis 4 pilar awal jika tabel masih kosong
insert into public.expertise_pillars (icon, title, description, tags, sort_order)
select * from (values
  ('bi-diagram-3', 'Network Engineering', 'Perancangan topologi adaptif, konfigurasi router, firewall, VPN, dan manajemen akses jaringan.', array['Cisco','Mikrotik','VPN','Firewall'], 1),
  ('bi-shield-shaded', 'SIEM & SOC Monitoring', 'Deteksi ancaman real-time, korelasi log server/endpoint, IDS/IPS, dan respons insiden keamanan.', array['Wazuh','Suricata','Snort','Forensic'], 2),
  ('bi-hdd-rack', 'Server & Virtualization', 'Administrasi server Linux & Windows, virtualisasi cluster, backup rutin, serta dukungan 24/7.', array['Linux','Windows','Proxmox','VMware'], 3),
  ('bi-box-seam', 'DevOps & Self-Hosting', 'Deployment container, manajemen reverse proxy, DNS, SSL/TLS, dan akses aman Cloudflare Tunnel.', array['Docker','Nginx','Cloudflare','SSL/TLS'], 4)
) as v(icon, title, description, tags, sort_order)
where not exists (select 1 from public.expertise_pillars);
