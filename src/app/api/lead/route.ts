import { NextResponse } from "next/server";

// Lead capture STUB: logs each submission. Connect email / Google Sheet / CRM here later.
export async function POST(req: Request) {
  const lead = await req.json().catch(() => null);
  if (!lead?.name || !lead?.whatsapp) {
    return NextResponse.json({ ok: false, error: "Name and WhatsApp number are required." }, { status: 400 });
  }
  console.log("[lead]", new Date().toISOString(), lead);
  return NextResponse.json({ ok: true });
}
