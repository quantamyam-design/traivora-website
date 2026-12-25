# TRAIVORA Backend (Supabase)

Phase 1: lead capture for ride + corporate enquiries.

## What is built here
- `supabase/migrations/20261225120000_create_leads.sql` — `leads` table with
  reference numbers (`TRV-YYYY-0001`), status pipeline, indexes and RLS.
  Public users cannot read or write the table directly.
- `supabase/functions/submit-lead/index.ts` — public Edge Function that
  validates the enquiry, checks Turnstile (when configured), blocks honeypot
  spam, saves the lead with the service role, and optionally sends a Telegram
  alert to dispatch.
- `frontend-submit-lead.ts` — typed helper to call from the React forms.

## Setup (one time)
1. Create a Supabase project named `traivora` (region: Mumbai `ap-south-1`
   if available). Free plan is fine to start; note free projects pause after
   about a week of inactivity, so add a daily keep-alive ping or upgrade
   before relying on it for live bookings.
2. Apply the migration: paste the SQL into Supabase Dashboard > SQL Editor
   and run it, or use the Supabase CLI (`supabase link`, `supabase db push`).
3. Deploy the function:
   `supabase functions deploy submit-lead --no-verify-jwt`
4. Set Edge Function secrets in the dashboard (never in chat or frontend):
   - `ALLOWED_ORIGINS` = your live origins, comma-separated
   - `TURNSTILE_SECRET_KEY` (optional, recommended)
   - `TELEGRAM_BOT_TOKEN` + `TELEGRAM_CHAT_ID` (optional, instant alerts)
   `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are provided automatically.
5. In the website source `.env`, set:
   `VITE_SUPABASE_FUNCTIONS_URL=https://<project-ref>.supabase.co/functions/v1`
6. Wire both forms (ride + corporate) to `submitLead()`, show the returned
   reference on the confirmation screen, and keep WhatsApp as a backup button.
7. Create your admin user in Supabase Auth; leads are visible in
   Dashboard > Table Editor > leads, and update the `status` column as you
   work each lead: new → contacted → quoted → confirmed → completed/lost.

## Security notes
- Never put the service role key in the website, GitHub, or chat.
- The anon/publishable key is not needed for lead submission at all.
- RLS is enabled with no public policies; only authenticated admins read/update.

## Next phases
- Admin dashboard page (login, lead list, status updates, search)
- Bookings table with driver/vehicle assignment
- Customer confirmation on WhatsApp Business API / email
- Invoices and corporate account statements
