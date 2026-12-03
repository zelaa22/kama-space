-- Jalankan di Supabase SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.kos (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  area text not null,
  address text not null,
  price_monthly integer not null check (price_monthly >= 0),
  gender text not null default 'Campur' check (gender in ('Putra','Putri','Campur')),
  room_size text default '',
  description text default '',
  facilities text[] not null default '{}',
  rules text[] not null default '{}',
  images text[] not null default '{}',
  phone text default '',
  distance_campus text default '',
  is_published boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text default '',
  message text not null,
  created_at timestamptz not null default now()
);

alter table public.kos enable row level security;
alter table public.messages enable row level security;

drop policy if exists "Public can read published kos" on public.kos;
create policy "Public can read published kos"
on public.kos for select
to anon, authenticated
using (is_published = true);

drop policy if exists "Public can send contact messages" on public.messages;
create policy "Public can send contact messages"
on public.messages for insert
to anon, authenticated
with check (
  char_length(trim(name)) between 1 and 120
  and char_length(trim(email)) between 5 and 254
  and char_length(trim(message)) between 1 and 5000
);

-- Contoh INSERT data bisa dilakukan melalui Table Editor.
-- Jangan membuka policy INSERT/UPDATE/DELETE kos untuk anon tanpa sistem admin yang aman.
