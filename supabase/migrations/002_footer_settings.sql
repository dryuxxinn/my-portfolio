-- Tambahkan kolom pengaturan footer dinamis ke tabel profile_settings
alter table public.profile_settings
  add column if not exists footer_eyebrow text not null default 'Let''s build something secure.',
  add column if not exists timezone text not null default 'UTC+7',
  add column if not exists footer_note text not null default 'Press Ctrl + K for terminal';
