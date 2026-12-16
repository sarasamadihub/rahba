-- Rahba Center — registrations table.
-- Run once in Supabase: Dashboard → SQL Editor → New query → paste → Run.

create table if not exists public.registrations (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  lang        text,
  name        text not null,
  phone       text not null,
  training    text not null,           -- training slug, e.g. "modern-traditional-sewing"
  age         text,
  area        text,
  schedule    text,
  level       text,
  message     text,
  status      text not null default 'new'
              check (status in ('new', 'contacted', 'enrolled', 'cancelled')),
  notes       text                     -- private follow-up notes written in the dashboard
);

create index if not exists registrations_created_at_idx on public.registrations (created_at desc);

-- Row Level Security ON with no policies: the public (anon) key can neither read nor write.
-- Only the website's server, using the secret key, can insert and read registrations.
alter table public.registrations enable row level security;
