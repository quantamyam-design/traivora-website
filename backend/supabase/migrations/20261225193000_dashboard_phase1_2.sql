-- Dashboard Phase 1+2: quote, booking, driver, payments, source.
alter table public.leads
  add column if not exists quote_amount numeric(12,2),
  add column if not exists advance_amount numeric(12,2) not null default 0,
  add column if not exists payment_status text not null default 'pending'
    check (payment_status in ('pending','advance_paid','paid','refunded')),
  add column if not exists payment_mode text,
  add column if not exists driver_name text,
  add column if not exists driver_phone text,
  add column if not exists vehicle_number text,
  add column if not exists source text not null default 'website',
  add column if not exists quoted_at timestamptz,
  add column if not exists confirmed_at timestamptz;

-- Admin can add manual leads (phone/WhatsApp enquiries).
drop policy if exists "admins can insert leads" on public.leads;
create policy "admins can insert leads"
  on public.leads for insert
  to authenticated
  with check ((auth.jwt() ->> 'email') = 'quantamyam@gmail.com');

grant insert on public.leads to authenticated;
grant usage, select on sequence public.lead_reference_seq to authenticated;
