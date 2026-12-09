import { NextResponse } from "next/server";

/**
 * Lead capture — STUB. Every assessment / trial form POSTs here, then the user is handed to WhatsApp.
 * Connect a destination when ready, e.g.:
 *  - Email: Resend  →  await resend.emails.send({ to: "admissions@qtvtutor.com", subject: `New lead: ${lead.name}`, text: JSON.stringify(lead, null, 2) })
 *  - Google Sheet: Apps Script web-app URL  →  await fetch(process.env.SHEET_WEBHOOK!, { method: "POST", body: JSON.stringify(lead) })
 *  - CRM: HubSpot / Zoho contacts API
 * Add spam protection (Cloudflare Turnstile) before going live.
 */
export async function POST(req: Request) {
  const lead = await req.json().catch(() => null);
  if (!lead?.name || !lead?.whatsapp) return NextResponse.json({ ok: false, error: "Name and WhatsApp number are required." }, { status: 400 });
  console.log("[lead]", new Date().toISOString(), lead);
  return NextResponse.json({ ok: true });
}
