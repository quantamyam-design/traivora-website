-- TRAIVORA lead capture backend (Phase 1)
-- Run in Supabase SQL Editor, or apply with: supabase db push

create extension if not exists pgcrypto;

create sequence if not exists public.lead_reference_seq start with 1;

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique
    default ('TRV-' || to_char(now() at time zone 'Asia/Kolkata', 'YYYY')
             || '-' || lpad(nextval('public.lead_reference_seq')::text, 4, '0')),
  type text not null check (type in ('ride', 'corporate')),
  service text,
  name text not null check (char_length(trim(name)) between 2 and 120),
  phone text not null check (phone ~ '^\+?[0-9][0-9 ()-]{7,17}$'),
  email text check (email is null or email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  company text,
  designation text,
  pickup text,
  destination text,
  travel_date date,
  travel_time time,
  passengers integer check (passengers is null or passengers between 1 and 200),
  vehicle text,
  headcount text,
  locations text,
  message text check (message is null or char_length(message) <= 4000),
  source_page text,
  status text not null default 'new'
    check (status in ('new', 'contacted', 'quoted', 'confirmed', 'completed', 'lost', 'spam')),
  assigned_to text,
  internal_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists leads_created_at_idx on public.leads (created_at desc);
create index if not exists leads_status_idx on public.leads (status, created_at desc);
create index if not exists leads_phone_idx on public.leads (phone);

create or replace function public.set_leads_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists leads_set_updated_at on public.leads;
create trigger leads_set_updated_at
  before update on public.leads
  for each row execute function public.set_leads_updated_at();

-- Security: RLS on, no public policies.
-- The website NEVER writes directly with the anon key.
-- Only the submit-lead Edge Function (service role) inserts,
-- and only authenticated admin users can read/update in the dashboard.
alter table public.leads enable row level security;

drop policy if exists "admins can read leads" on public.leads;
create policy "admins can read leads"
  on public.leads for select
  to authenticated
  using (true);

drop policy if exists "admins can update leads" on public.leads;
create policy "admins can update leads"
  on public.leads for update
  to authenticated
  using (true)
  with check (true);

-- No insert/delete policies for anon or authenticated:
-- inserts happen only via the Edge Function's service role,
-- deletes only from the Supabase dashboard by the project owner.

comment on table public.leads is 'TRAIVORA website enquiries (ride + corporate). Inserted only by submit-lead Edge Function.';

-- Table privileges (RLS policies above still control row access).
-- service_role bypasses RLS but still needs table grants when the table
-- was created via SQL Editor.
grant select, insert, update on public.leads to service_role;
grant select, update on public.leads to authenticated;
grant usage, select on sequence public.lead_reference_seq to service_role;
