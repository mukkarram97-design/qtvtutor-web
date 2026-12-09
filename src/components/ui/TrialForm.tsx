"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { audiences } from "@/lib/site";

const countries = ["United Kingdom", "United States", "Canada", "Australia", "Pakistan", "France", "Germany", "UAE", "Saudi Arabia", "Oman", "Other"];

/** Free-trial / free-assessment form. Wire `onSubmit` to your CRM, email API or WhatsApp later. */
export default function TrialForm({ dark = false }: { dark?: boolean }) {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const data = Object.fromEntries(new FormData(e.currentTarget));
    // TODO: POST to /api/register (create route handler) — keep reCAPTCHA/Turnstile there.
    console.log("free trial request", data);
    await new Promise((r) => setTimeout(r, 700));
    setLoading(false);
    setSent(true);
  }

  const label = dark ? "text-white/80" : "text-night";
  return (
    <AnimatePresence mode="wait">
      {sent ? (
        <motion.div key="ok" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`rounded-[24px] p-8 ${dark ? "bg-white/5 text-white" : "bg-white"}`} role="status">
          <p className="arabic text-4xl text-gold">جَزَاكَ ٱللَّٰهُ خَيْرًا</p>
          <p className="mt-4 font-display text-3xl">Request received.</p>
          <p className={`mt-2 ${dark ? "text-white/70" : "text-mist"}`}>Our team will message you on WhatsApp within a few hours to book your free assessment.</p>
        </motion.div>
      ) : (
        <motion.form key="form" exit={{ opacity: 0 }} onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
          <Field label="Your name" className={label}><input required name="name" autoComplete="name" className="field" /></Field>
          <Field label="Email" className={label}><input required type="email" name="email" autoComplete="email" className="field" /></Field>
          <Field label="WhatsApp number" className={label}><input required type="tel" name="whatsapp" autoComplete="tel" placeholder="+44 7…" className="field" /></Field>
          <Field label="Country" className={label}>
            <select name="country" className="field" defaultValue="">
              <option value="" disabled>Choose your country</option>
              {countries.map((c) => <option key={c}>{c}</option>)}
            </select>
          </Field>
          <Field label="Who is learning?" className={label}>
            <select name="for" className="field" defaultValue="children">
              {audiences.map((a) => <option key={a.id} value={a.id}>{a.title}</option>)}
            </select>
          </Field>
          <Field label="Teacher preference" className={label}>
            <select name="teacher" className="field" defaultValue="any">
              <option value="any">No preference</option>
              <option value="female">Female teacher</option>
              <option value="male">Male teacher</option>
            </select>
          </Field>
          <button disabled={loading} className="btn btn-primary mt-2 sm:col-span-2">{loading ? "Sending…" : "Book my free trial"}</button>
          <p className={`text-xs sm:col-span-2 ${dark ? "text-white/50" : "text-mist"}`}>We’ll only use your details to arrange your classes. No payment needed for the trial.</p>
        </motion.form>
      )}
    </AnimatePresence>
  );
}

function Field({ label, className, children }: { label: string; className: string; children: React.ReactNode }) {
  return <label className={`grid gap-1.5 text-sm font-medium ${className}`}>{label}{children}</label>;
}
