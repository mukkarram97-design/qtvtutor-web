"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { courses, site } from "@/lib/site";

/**
 * Free assessment — 5 short steps → personal recommendation → WhatsApp handoff.
 * Progress is saved in localStorage so people can come back. Leads also POST to /api/lead (stub).
 */

type Answers = {
  who: string; age: string; level: string; goals: string[];
  days: string; time: string; teacher: string;
  name: string; whatsapp: string; email: string; country: string;
};
const empty: Answers = { who: "", age: "", level: "", goals: [], days: "", time: "", teacher: "any", name: "", whatsapp: "", email: "", country: "" };
const KEY = "qtv-assessment-v1";

const WHO = [
  { v: "child", label: "My child", hint: "Ages 4–16", icon: "🧒" },
  { v: "children", label: "My children", hint: "Family plan", icon: "👨‍👩‍👧" },
  { v: "me", label: "Myself", hint: "Adult learner", icon: "🧑" },
  { v: "sister", label: "Myself, with a female tutor", hint: "For sisters", icon: "🧕" },
];
const AGES = ["4–6", "7–9", "10–12", "13–17", "18–30", "31–50", "50+"];
const LEVELS = [
  { v: "none", label: "Can’t read Arabic yet" },
  { v: "qaida", label: "Learning the letters (Qaida)" },
  { v: "slow", label: "Reads the Quran slowly" },
  { v: "fluent", label: "Reads fluently, wants better Tajweed" },
  { v: "hifz", label: "Already memorising" },
];
const GOALS = ["Read the Quran", "Tajweed", "Memorise (Hifz)", "Understand Arabic", "Islamic studies", "Duas and salah"];
const DAYS = ["2 days a week", "3 days a week", "5 days a week", "Not sure yet"];
const TIMES = ["Morning", "Afternoon", "Evening", "Weekends"];
const COUNTRIES = ["United Kingdom", "United States", "Canada", "Australia", "Pakistan", "UAE", "Saudi Arabia", "Germany", "France", "Other"];

function recommend(a: Answers) {
  const kid = a.who === "child" || a.who === "children" || ["4–6", "7–9", "10–12"].includes(a.age);
  const g = a.goals;
  let slug = kid ? "quran-for-kids" : "quran-reading-for-beginners";
  if (a.level === "none" || a.level === "qaida") slug = kid ? "qaida-for-beginners" : "basic-qaida-for-adults";
  else if (g.includes("Memorise (Hifz)") || a.level === "hifz") slug = kid ? "online-quran-memorization-for-kids" : "quran-memorization";
  else if (g.includes("Tajweed") || a.level === "fluent") slug = kid ? "quran-recitation-for-kids" : "quran-with-tajweed-and-tarteel";
  else if (g.includes("Understand Arabic")) slug = "arabic-language";
  return courses.find((c) => c.slug === slug) ?? courses[0];
}

export default function AssessmentWizard({ dark = false, compact = false }: { dark?: boolean; compact?: boolean }) {
  const [a, setA] = useState<Answers>(empty);
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [done, setDone] = useState(false);
  const [sending, setSending] = useState(false);
  const [err, setErr] = useState("");

  useEffect(() => {
    try { const s = JSON.parse(localStorage.getItem(KEY) || "null"); if (s?.a) { setA({ ...empty, ...s.a }); setStep(Math.min(s.step ?? 0, 4)); } } catch {}
  }, []);
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify({ a, step })); } catch {} }, [a, step]);

  const set = <K extends keyof Answers>(k: K, v: Answers[K]) => { setA((p) => ({ ...p, [k]: v })); setErr(""); };
  const rec = useMemo(() => recommend(a), [a]);
  const female = a.who === "sister" || a.teacher === "female";

  const steps = [
    { title: "Who Is Learning?", ok: !!a.who },
    { title: "Age and Current Level", ok: !!a.age && !!a.level },
    { title: "What Do You Want to Achieve?", ok: a.goals.length > 0 },
    { title: "When Suits You?", ok: !!a.days && !!a.time },
    { title: "Where Should We Send Your Plan?", ok: a.name.trim().length > 1 && /^[+\d][\d\s-]{6,}$/.test(a.whatsapp.trim()) && !!a.country },
  ];
  const go = (d: number) => {
    if (d > 0 && !steps[step].ok) { setErr(step === 4 ? "Add your name, a WhatsApp number with country code, and your country." : "Choose an option to continue."); return; }
    setDir(d); setStep((s) => Math.max(0, Math.min(4, s + d)));
  };

  const waText = encodeURIComponent(
    `As-salamu alaykum QTV Tutor! I'd like my 3 free trial classes.\n\n` +
    `Name: ${a.name}\nLearner: ${WHO.find((w) => w.v === a.who)?.label} (age ${a.age})\nLevel: ${LEVELS.find((l) => l.v === a.level)?.label}\n` +
    `Goals: ${a.goals.join(", ")}\nSchedule: ${a.days}, ${a.time}\nTeacher: ${female ? "Female" : a.teacher === "male" ? "Male" : "No preference"}\n` +
    `Country: ${a.country}\nRecommended: ${rec.title}`
  );
  const waLink = `${site.whatsapp}?text=${waText}`;

  async function submit() {
    if (!steps[4].ok) { go(1); return; }
    setSending(true);
    try { await fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...a, recommended: rec.slug, source: "assessment" }) }); } catch {}
    setSending(false); setDone(true);
    try { localStorage.removeItem(KEY); } catch {}
  }

  const t = dark
    ? { card: "text-white", sub: "text-white/65", opt: "border-white/15 bg-white/[0.04] hover:border-white/40", on: "border-gold bg-gold/15 ring-1 ring-gold", field: "field !bg-white/[0.06] !text-white !border-white/15 placeholder:text-white/35", track: "bg-white/10" }
    : { card: "text-night", sub: "text-mist", opt: "border-night/12 bg-white hover:border-emerald/50", on: "border-emerald bg-emerald/[0.07] ring-1 ring-emerald", field: "field", track: "bg-night/10" };

  const Opt = ({ on, onClick, children, className = "" }: { on: boolean; onClick: () => void; children: React.ReactNode; className?: string }) => (
    <button type="button" onClick={onClick} aria-pressed={on} className={`rounded-xl border px-4 py-3.5 text-left transition-[background-color,border-color,color,box-shadow] duration-200 ${on ? t.on : t.opt} ${className}`}>{children}</button>
  );

  if (done) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className={t.card} role="status">
        <p className="arabic text-4xl text-gold">بَارَكَ ٱللَّٰهُ فِيكُم</p>
        <p className="mt-4 font-display text-3xl md:text-4xl">Your 3 Free Classes Are Almost Booked.</p>
        <div className={`mt-6 rounded-xl border p-5 ${dark ? "border-white/15 bg-white/[0.05]" : "border-night/10 bg-sage"}`}>
          <p className={`text-sm ${t.sub}`}>Recommended starting course</p>
          <p className="mt-1 font-display text-2xl">{rec.title}</p>
          <p className={`mt-1 ${t.sub}`}>{rec.summary}</p>
          {female && <p className="mt-3 text-sm font-semibold text-rose">Female tutor requested ✓</p>}
        </div>
        <p className={`mt-6 ${t.sub}`}>Last step: send your plan to our admissions team on WhatsApp. They’ll confirm your class times, usually within a few hours.</p>
        <a href={waLink} target="_blank" rel="noopener" className="btn mt-5 w-full bg-[#25D366] text-lg text-white hover:brightness-95">Confirm on WhatsApp</a>
        <Link href={`/courses/${rec.slug}`} className={`mt-3 block text-center text-sm underline-offset-4 hover:underline ${t.sub}`}>Read About {rec.title}</Link>
      </motion.div>
    );
  }

  return (
    <div className={t.card}>
      {/* Progress */}
      <div className="flex items-center justify-between text-sm">
        <span className={t.sub}>Step {step + 1} of 5</span>
        <span className="font-semibold text-gold">3 free classes, no card needed</span>
      </div>
      <div className={`mt-2 grid grid-cols-5 gap-1.5`}>
        {steps.map((_, i) => (
          <span key={i} className={`h-1.5 overflow-hidden rounded ${t.track}`}>
            <motion.span className="block h-full bg-[linear-gradient(90deg,#1d9a74,#7c3aed,#f472b6)]" initial={false} animate={{ width: i <= step ? "100%" : "0%" }} transition={{ duration: 0.5 }} />
          </span>
        ))}
      </div>

      <div className="relative mt-7 min-h-[300px] overflow-hidden">
        <AnimatePresence mode="wait" custom={dir} initial={false}>
          <motion.div key={step} custom={dir}
            initial={{ x: dir * 60, opacity: 0, filter: "blur(6px)" }} animate={{ x: 0, opacity: 1, filter: "blur(0px)" }} exit={{ x: dir * -60, opacity: 0, filter: "blur(6px)" }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
            <p className={`font-display ${compact ? "text-2xl" : "text-2xl md:text-3xl"}`}>{steps[step].title}</p>

            {step === 0 && (
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {WHO.map((w) => (
                  <Opt key={w.v} on={a.who === w.v} onClick={() => { set("who", w.v); if (w.v === "sister") set("teacher", "female"); setTimeout(() => { setDir(1); setStep(1); }, 220); }}>
                    <span className="text-2xl" aria-hidden>{w.icon}</span>
                    <span className="mt-1 block font-semibold">{w.label}</span><span className={`text-sm ${t.sub}`}>{w.hint}</span>
                  </Opt>
                ))}
              </div>
            )}

            {step === 1 && (
              <div className="mt-5 space-y-5">
                <div><p className={`mb-2 text-sm ${t.sub}`}>Learner’s age</p>
                  <div className="flex flex-wrap gap-2">{AGES.map((x) => <Opt key={x} on={a.age === x} onClick={() => set("age", x)} className="!py-2.5">{x}</Opt>)}</div></div>
                <div><p className={`mb-2 text-sm ${t.sub}`}>Reading level today</p>
                  <div className="grid gap-2 sm:grid-cols-2">{LEVELS.map((l) => <Opt key={l.v} on={a.level === l.v} onClick={() => set("level", l.v)} className="!py-3">{l.label}</Opt>)}</div></div>
              </div>
            )}

            {step === 2 && (
              <div className="mt-5">
                <p className={`mb-3 text-sm ${t.sub}`}>Choose all that apply.</p>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {GOALS.map((gl) => {
                    const on = a.goals.includes(gl);
                    return <Opt key={gl} on={on} onClick={() => set("goals", on ? a.goals.filter((x) => x !== gl) : [...a.goals, gl])}>
                      <span className="flex items-center gap-3"><span className={`grid h-5 w-5 place-items-center rounded-md border text-xs ${on ? "border-gold bg-gold text-night" : "border-current opacity-50"}`}>{on ? "✓" : ""}</span>{gl}</span>
                    </Opt>;
                  })}
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="mt-5 space-y-5">
                <div><p className={`mb-2 text-sm ${t.sub}`}>How often?</p><div className="grid grid-cols-2 gap-2">{DAYS.map((x) => <Opt key={x} on={a.days === x} onClick={() => set("days", x)} className="!py-3">{x}</Opt>)}</div></div>
                <div><p className={`mb-2 text-sm ${t.sub}`}>Best time in your time zone</p><div className="grid grid-cols-2 gap-2 sm:grid-cols-4">{TIMES.map((x) => <Opt key={x} on={a.time === x} onClick={() => set("time", x)} className="!py-3 text-center">{x}</Opt>)}</div></div>
                <div><p className={`mb-2 text-sm ${t.sub}`}>Teacher</p><div className="grid grid-cols-3 gap-2">{[["any", "No preference"], ["female", "Female"], ["male", "Male"]].map(([v, l]) => <Opt key={v} on={a.teacher === v} onClick={() => set("teacher", v)} className="!py-3 text-center">{l}</Opt>)}</div></div>
              </div>
            )}

            {step === 4 && (
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <label className="grid gap-1.5 text-base font-medium lg:text-sm">Your name<input className={t.field} autoComplete="name" value={a.name} onChange={(e) => set("name", e.target.value)} /></label>
                <label className="grid gap-1.5 text-base font-medium lg:text-sm">WhatsApp number<input className={t.field} type="tel" autoComplete="tel" placeholder="+44 7700 900123" value={a.whatsapp} onChange={(e) => set("whatsapp", e.target.value)} /></label>
                <label className="grid gap-1.5 text-base font-medium lg:text-sm">Country
                  <select className={t.field} value={a.country} onChange={(e) => set("country", e.target.value)}><option value="" disabled>Choose your country</option>{COUNTRIES.map((c) => <option key={c} className="text-night">{c}</option>)}</select></label>
                <label className="grid gap-1.5 text-base font-medium lg:text-sm"><span>Email <span className={`whitespace-nowrap font-normal ${t.sub}`}>(optional)</span></span><input className={t.field} type="email" autoComplete="email" value={a.email} onChange={(e) => set("email", e.target.value)} /></label>
                <div className={`rounded-xl border p-4 sm:col-span-2 ${dark ? "border-white/10 bg-white/[0.04]" : "border-night/10 bg-sage"}`}>
                  <p className={`text-sm ${t.sub}`}>Based on your answers, we recommend</p>
                  <p className="font-display text-xl">{rec.title}</p>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {err && <p className="mt-3 text-sm font-medium text-rose" role="alert">{err}</p>}
      <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:items-center">
        {step > 0 && <button type="button" onClick={() => go(-1)} className={`btn w-full border sm:w-auto ${dark ? "border-white/20 text-white hover:bg-white/10" : "border-night/15 text-night hover:bg-night/5"}`}>Back</button>}
        {step < 4
          ? <button type="button" onClick={() => go(1)} className="btn btn-primary w-full sm:ml-auto sm:w-auto">Continue</button>
          : <button type="button" onClick={submit} disabled={sending} className="btn btn-primary shine w-full text-lg sm:ml-auto sm:w-auto">{sending ? "Saving…" : "Get My 3 Free Classes"}</button>}
      </div>
      <p className={`mt-4 text-base lg:text-xs ${t.sub}`}>Takes about a minute. We only use your details to arrange your classes.</p>
    </div>
  );
}
