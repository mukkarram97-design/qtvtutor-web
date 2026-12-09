"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { audiences, site } from "@/lib/site";

const countries = ["United Kingdom", "United States", "Canada", "Australia", "Pakistan", "France", "Germany", "UAE", "Saudi Arabia", "Oman", "Other"];

/** Free-trial / free-assessment form. Wire `onSubmit` to your CRM, email API or WhatsApp later. */
export default function TrialForm({ dark = false }: { dark?: boolean }) {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [wa, setWa] = useState(site.whatsapp);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const data = Object.fromEntries(new FormData(e.currentTarget));
    try { await fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, source: "quick-form" }) }); } catch {}
    setWa(`${site.whatsapp}?text=${encodeURIComponent(`As-salamu alaykum QTV Tutor! I'd like my 3 free trial classes.\nName: ${data.name}\nLearner: ${data.for}\nTeacher: ${data.teacher}\nCountry: ${data.country}`)}`);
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
          <p className={`mt-2 ${dark ? "text-white/70" : "text-mist"}`}>Send your details to admissions on WhatsApp to confirm your 3 free classes.</p>
          <a href={wa} target="_blank" rel="noopener" className="btn mt-5 w-full bg-[#25D366] text-white hover:brightness-95">Confirm on WhatsApp</a>
        </motion.div>
      ) : (
        <motion.form key="form" data-lead-form exit={{ opacity: 0 }} onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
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
          <button disabled={loading} className="btn btn-primary mt-2 sm:col-span-2">{loading ? "Sending…" : "Get my 3 free classes"}</button>
          <p className={`text-base sm:col-span-2 lg:text-sm ${dark ? "text-white/50" : "text-mist"}`}>We’ll only use your details to arrange your classes. No payment needed for the 3 free classes.</p>
        </motion.form>
      )}
    </AnimatePresence>
  );
}

function Field({ label, className, children }: { label: string; className: string; children: React.ReactNode }) {
  return <label className={`grid gap-1.5 text-base font-medium lg:text-sm ${className}`}>{label}{children}</label>;
}
