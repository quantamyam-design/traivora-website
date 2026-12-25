-- Fix: permission denied for table leads (42501) from submit-lead function.
grant select, insert, update on public.leads to service_role;
grant select, update on public.leads to authenticated;
grant usage, select on sequence public.lead_reference_seq to service_role;
