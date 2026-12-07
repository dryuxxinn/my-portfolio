-- ============================================================================
-- Migration 003: Contact Messages, Privacy-Friendly Analytics, & Admin Audit Logs
-- Jalankan di Supabase Dashboard -> SQL Editor
-- ============================================================================

-- 1. Contact Messages (Inbox pengunjung)
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text not null,
  message text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.contact_messages enable row level security;

create policy "Public insert contact_messages"
  on public.contact_messages for insert
  with check (true);

create policy "Admin manage contact_messages"
  on public.contact_messages for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

-- 2. Analytics Events (Project Views & CV Downloads)
create table if not exists public.analytics_events (
  id uuid primary key default gen_random_uuid(),
  event_type text not null check (event_type in ('project_view', 'cv_download')),
  target text not null,
  created_at timestamptz not null default now()
);

create index if not exists idx_analytics_events_type_target
  on public.analytics_events (event_type, target);

alter table public.analytics_events enable row level security;

create policy "Public insert analytics_events"
  on public.analytics_events for insert
  with check (true);

create policy "Admin read analytics_events"
  on public.analytics_events for select
  using (auth.role() = 'authenticated');

-- 3. Admin Audit Logs
create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_email text not null,
  action text not null,
  entity text not null,
  summary text not null,
  created_at timestamptz not null default now()
);

alter table public.audit_logs enable row level security;

create policy "Admin manage audit_logs"
  on public.audit_logs for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');
