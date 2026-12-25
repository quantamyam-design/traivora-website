-- Admin dashboard: only the TRAIVORA admin email can read/update leads.
drop policy if exists "admins can read leads" on public.leads;
create policy "admins can read leads"
  on public.leads for select
  to authenticated
  using ((auth.jwt() ->> 'email') = 'quantamyam@gmail.com');

drop policy if exists "admins can update leads" on public.leads;
create policy "admins can update leads"
  on public.leads for update
  to authenticated
  using ((auth.jwt() ->> 'email') = 'quantamyam@gmail.com')
  with check ((auth.jwt() ->> 'email') = 'quantamyam@gmail.com');

grant select, update on public.leads to authenticated;

-- Live updates in the admin dashboard.
do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'leads'
  ) then
    alter publication supabase_realtime add table public.leads;
  end if;
end $$;
