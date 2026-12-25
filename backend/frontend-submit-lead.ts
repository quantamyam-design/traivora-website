// Drop-in frontend helper for the TRAIVORA enquiry forms.
// In the Vite source, set VITE_SUPABASE_FUNCTIONS_URL in .env, e.g.
// VITE_SUPABASE_FUNCTIONS_URL=https://<project-ref>.supabase.co/functions/v1
// No Supabase keys are needed in the frontend for lead submission.

export interface LeadPayload {
  type: "ride" | "corporate";
  service?: string;
  name: string;
  phone: string;
  email?: string;
  company?: string;
  designation?: string;
  pickup?: string;
  destination?: string;
  travelDate?: string; // YYYY-MM-DD
  travelTime?: string; // HH:MM
  passengers?: number;
  vehicle?: string;
  headcount?: string;
  locations?: string;
  message?: string;
  turnstileToken?: string;
  website?: string; // honeypot, keep hidden and empty
}

export async function submitLead(payload: LeadPayload): Promise<{ reference: string }> {
  const base = import.meta.env.VITE_SUPABASE_FUNCTIONS_URL as string | undefined;
  if (!base) throw new Error("Backend is not configured yet.");
  const res = await fetch(`${base.replace(/\/$/, "")}/submit-lead`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ ...payload, sourcePage: window.location.pathname }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error ?? "Could not send your enquiry. Please try WhatsApp.");
  return { reference: data.reference };
}
