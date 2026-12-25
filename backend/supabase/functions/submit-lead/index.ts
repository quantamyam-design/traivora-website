// TRAIVORA submit-lead Edge Function
// Deploy: supabase functions deploy submit-lead --no-verify-jwt
//
// Required secrets (set in Supabase dashboard > Edge Functions > Secrets,
// never in frontend code or chat):
//   SUPABASE_URL                (auto-provided)
//   SUPABASE_SERVICE_ROLE_KEY   (auto-provided)
// Optional secrets:
//   TURNSTILE_SECRET_KEY        Cloudflare Turnstile server secret
//   TELEGRAM_BOT_TOKEN          instant lead alerts to dispatch
//   TELEGRAM_CHAT_ID            chat/group id that receives alerts
//   ALLOWED_ORIGINS             comma-separated, e.g. https://traivora.in,https://traivora.pages.dev

import { createClient } from "jsr:@supabase/supabase-js@2";

const allowedOrigins = (Deno.env.get("ALLOWED_ORIGINS") ??
  "https://traivora.in,https://www.traivora.in,https://traivora.pages.dev,http://localhost:5173")
  .split(",").map((s) => s.trim()).filter(Boolean);

function corsHeaders(origin: string | null): HeadersInit {
  const allow = origin && allowedOrigins.includes(origin) ? origin : allowedOrigins[0];
  return {
    "Access-Control-Allow-Origin": allow,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "content-type",
    "Vary": "Origin",
  };
}

function json(body: unknown, status: number, origin: string | null): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", ...corsHeaders(origin) },
  });
}

const clean = (v: unknown, max = 500): string | null => {
  if (typeof v !== "string") return null;
  const t = v.trim().slice(0, max);
  return t.length ? t : null;
};

async function verifyTurnstile(token: string | null, ip: string | null): Promise<boolean> {
  const secret = Deno.env.get("TURNSTILE_SECRET_KEY");
  if (!secret) return true; // Turnstile not configured yet
  if (!token) return false;
  const form = new FormData();
  form.append("secret", secret);
  form.append("response", token);
  if (ip) form.append("remoteip", ip);
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body: form,
  });
  const data = await res.json().catch(() => ({ success: false }));
  return data.success === true;
}

async function notifyTelegram(text: string): Promise<void> {
  const token = Deno.env.get("TELEGRAM_BOT_TOKEN");
  const chatId = Deno.env.get("TELEGRAM_CHAT_ID");
  if (!token || !chatId) return;
  try {
    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text, disable_web_page_preview: true }),
    });
  } catch (_) {
    // Lead is already saved; notification failure must not fail the request.
  }
}

Deno.serve(async (req: Request) => {
  const origin = req.headers.get("origin");
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: corsHeaders(origin) });
  }
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405, origin);

  let payload: Record<string, unknown>;
  try {
    payload = await req.json();
  } catch {
    return json({ error: "Invalid JSON" }, 400, origin);
  }

  // Honeypot: real users never fill this hidden field.
  if (clean(payload.website)) return json({ ok: true, reference: "TRV-OK" }, 200, origin);

  const ip = req.headers.get("cf-connecting-ip") ?? req.headers.get("x-forwarded-for");
  const human = await verifyTurnstile(clean(payload.turnstileToken, 4000), ip);
  if (!human) return json({ error: "Spam check failed. Please try again." }, 403, origin);

  const type = payload.type === "corporate" ? "corporate" : "ride";
  const name = clean(payload.name, 120);
  const phoneRaw = clean(payload.phone, 24);
  const phone = phoneRaw ? phoneRaw.replace(/[^\d+]/g, "") : null;
  const email = clean(payload.email, 160);

  if (!name || name.length < 2) return json({ error: "Please enter your name." }, 422, origin);
  if (!phone || !/^\+?\d{10,15}$/.test(phone)) {
    return json({ error: "Please enter a valid phone number." }, 422, origin);
  }
  if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return json({ error: "Please enter a valid email address." }, 422, origin);
  }

  const passengersRaw = Number(payload.passengers);
  const lead = {
    type,
    service: clean(payload.service, 80),
    name,
    phone,
    email,
    company: clean(payload.company, 160),
    designation: clean(payload.designation, 120),
    pickup: clean(payload.pickup, 300),
    destination: clean(payload.destination, 300),
    travel_date: clean(payload.travelDate, 10),
    travel_time: clean(payload.travelTime, 8),
    passengers: Number.isFinite(passengersRaw) && passengersRaw > 0
      ? Math.min(Math.round(passengersRaw), 200)
      : null,
    vehicle: clean(payload.vehicle, 80),
    headcount: clean(payload.headcount, 120),
    locations: clean(payload.locations, 300),
    message: clean(payload.message, 4000),
    source_page: clean(payload.sourcePage, 300),
  };

  const secretKeysRaw = Deno.env.get("SUPABASE_SECRET_KEYS");
  let secretKey: string | undefined;
  if (secretKeysRaw) {
    try { secretKey = JSON.parse(secretKeysRaw)["default"]; } catch { /* fall through */ }
  }
  // Prefer legacy service_role JWT for supabase-js compatibility; fall back to secret key.
  secretKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? secretKey;
  if (!secretKey) {
    console.error("No Supabase secret key available in function environment");
    return json({ error: "Could not save your request. Please try again or contact us directly." }, 500, origin);
  }
  const supabase = createClient(
    Deno.env.get("SUPABASE_URL")!,
    secretKey,
    { auth: { persistSession: false } },
  );

  const { data, error } = await supabase
    .from("leads")
    .insert(lead)
    .select("reference")
    .single();

  if (error) {
    console.error("lead insert failed", error.code, error.message, error.details, error.hint);
    return json({ error: "Could not save your enquiry. Please call or WhatsApp us." }, 500, origin);
  }

  const lines = [
    `New TRAIVORA lead ${data.reference} (${type})`,
    `Name: ${name}`,
    `Phone: ${phone}`,
    email ? `Email: ${email}` : null,
    lead.company ? `Company: ${lead.company}` : null,
    lead.service ? `Service: ${lead.service}` : null,
    lead.pickup ? `Pickup: ${lead.pickup}` : null,
    lead.destination ? `Destination: ${lead.destination}` : null,
    lead.travel_date ? `Date: ${lead.travel_date}${lead.travel_time ? " " + lead.travel_time : ""}` : null,
    lead.message ? `Notes: ${lead.message}` : null,
  ].filter(Boolean).join("\n");
  await notifyTelegram(lines);

  return json({ ok: true, reference: data.reference }, 201, origin);
});
