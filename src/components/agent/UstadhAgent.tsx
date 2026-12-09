"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import UstadhIcon from "./UstadhIcon";
import Logo from "@/components/ui/Logo";

type Msg = { role: "user" | "assistant"; content: string };

const starters = [
  "What is Idgham in Tajweed?",
  "How should I start memorising?",
  "Explain Surah Al-Ikhlas simply",
  "Which course suits my 6-year-old?",
];

/**
 * Ustadh AI — floating Quran & Tajweed helper.
 * Talks to POST /api/agent ({ messages }) → { reply }. Swap the stub in src/app/api/agent/route.ts
 * for your model (Claude API, etc.) when you connect it.
 */
export default function UstadhAgent() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([
    { role: "assistant", content: "As-salamu alaykum! I’m Ustadh AI. Ask me about Tajweed rules, memorisation, the meaning of a surah, or which QTV course fits you." },
  ]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  // Phones: keep the panel (and its input) inside the visible area when the keyboard opens.
  const [vv, setVv] = useState<{ top: number; height: number } | null>(null);
  useEffect(() => {
    const v = window.visualViewport;
    if (!open || !v) { setVv(null); return; }
    const mq = window.matchMedia("(max-width: 639px)");
    const fit = () => setVv(mq.matches ? { top: v.offsetTop + 12, height: v.height - 24 } : null);
    fit(); v.addEventListener("resize", fit); v.addEventListener("scroll", fit); mq.addEventListener("change", fit);
    return () => { v.removeEventListener("resize", fit); v.removeEventListener("scroll", fit); mq.removeEventListener("change", fit); };
  }, [open]);

  useEffect(() => { listRef.current?.scrollTo({ top: 1e6, behavior: "smooth" }); }, [msgs, busy]);
  useEffect(() => { if (open) setTimeout(() => inputRef.current?.focus(), 300); }, [open]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k);
  }, []);

  async function send(text: string) {
    const t = text.trim();
    if (!t || busy) return;
    const next = [...msgs, { role: "user" as const, content: t }];
    setMsgs(next); setInput(""); setBusy(true);
    try {
      const r = await fetch("/api/agent", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: next }) });
      const data = await r.json();
      setMsgs((m) => [...m, { role: "assistant", content: data.reply ?? "Sorry, I couldn’t answer that. Try again, or message us on WhatsApp." }]);
    } catch {
      setMsgs((m) => [...m, { role: "assistant", content: "I can’t reach the server right now. Check your connection, or message us on WhatsApp." }]);
    } finally { setBusy(false); }
  }

  return (
    <>
      {/* Launcher */}
      <div className={`float-ui fixed bottom-5 right-5 z-[60] flex items-center gap-3 max-sm:bottom-4 max-sm:right-3 ${open ? "max-sm:hidden" : ""}`}>
        <AnimatePresence>
          {!open && (
            <motion.span initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }} transition={{ delay: 1.5 }}
              className="glass-dark hidden rounded-lg px-3.5 py-2 text-sm font-semibold text-white shadow-xl sm:block">
              Ask Ustadh AI
            </motion.span>
          )}
        </AnimatePresence>
        <button
          onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="ustadh-panel"
          aria-label={open ? "Close Ustadh AI" : "Open Ustadh AI, your Quran helper"}
          className="group relative grid h-[66px] w-[66px] place-items-center max-sm:h-14 max-sm:w-14 rounded-[18px] p-[2px] shadow-[0_20px_40px_-12px_rgba(124,58,237,.7)] transition-transform hover:scale-105"
        >
          <span className="absolute inset-0 overflow-hidden rounded-[18px]">
            <span className="absolute inset-[-60%] animate-[spin_5s_linear_infinite] bg-[conic-gradient(#c9a54a,#7c3aed,#f472b6,#1d9a74,#c9a54a)] motion-reduce:animate-none" />
          </span>
          <span className="relative grid h-full w-full place-items-center rounded-[16px] bg-[linear-gradient(145deg,#0c2e25,#1e1240)]">
            <AnimatePresence mode="wait" initial={false}>
              {open ? (
                <motion.svg key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} width="22" height="22" viewBox="0 0 24 24" stroke="white" strokeWidth="2.4" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></motion.svg>
              ) : (
                <motion.span key="i" initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.5, opacity: 0 }}><UstadhIcon size={34} /></motion.span>
              )}
            </AnimatePresence>
          </span>
          {!open && <span className="absolute -right-1 -top-1 h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald" />}
        </button>
      </div>

      {/* Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="ustadh-panel" role="dialog" aria-label="Ustadh AI chat"
            initial={{ opacity: 0, y: 30, scale: 0.92, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }} exit={{ opacity: 0, y: 20, scale: 0.95, filter: "blur(6px)" }}
            transition={{ type: "spring", damping: 24, stiffness: 260 }}
            style={vv ? { top: vv.top, height: vv.height, bottom: "auto" } : undefined}
            className="fixed bottom-[96px] right-3 z-[60] flex h-[min(640px,calc(100svh-120px))] w-[min(410px,calc(100vw-24px))] origin-bottom-right max-sm:inset-3 max-sm:h-auto max-sm:w-auto flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0b1f1a]/85 text-white shadow-[0_40px_100px_-20px_rgba(0,0,0,.7)] backdrop-blur-2xl sm:right-5"
          >
            <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-violet/40 blur-3xl" />
            <div className="pointer-events-none absolute -left-16 top-24 h-48 w-48 rounded-full bg-emerald/30 blur-3xl" />

            <header className="relative flex items-center gap-3 border-b border-white/10 px-5 py-4">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/10"><UstadhIcon size={30} /></span>
              <span className="flex-1">
                <span className="block font-display text-lg leading-tight">Ustadh AI</span>
                <span className="flex items-center gap-1.5 text-xs text-white/60"><span className="h-1.5 w-1.5 rounded-full bg-emerald" />Quran and Tajweed helper (beta) by <Logo variant="white" mark className="h-3.5" /></span>
              </span>
              <button onClick={() => setOpen(false)} className="grid h-11 w-11 place-items-center rounded-lg text-white/60 hover:bg-white/10 hover:text-white" aria-label="Close chat">
                <svg width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M6 6l12 12M18 6L6 18" /></svg>
              </button>
            </header>

            <div ref={listRef} className="relative flex-1 space-y-3 overflow-y-auto px-5 py-5" aria-live="polite">
              {msgs.map((m, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                  <p className={`max-w-[85%] whitespace-pre-wrap rounded-xl px-4 py-3 text-base leading-relaxed sm:text-[0.95rem] ${m.role === "user" ? "rounded-br-sm bg-[linear-gradient(135deg,#7c3aed,#a855f7)]" : "rounded-bl-sm border border-white/10 bg-white/[0.07]"}`}>{m.content}</p>
                </motion.div>
              ))}
              {busy && (
                <div className="flex gap-1.5 px-2 py-3" aria-label="Ustadh AI is typing">
                  {[0, 1, 2].map((d) => <motion.span key={d} className="h-2 w-2 rounded-full bg-gold" animate={{ y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 0.9, delay: d * 0.15 }} />)}
                </div>
              )}
              {msgs.length === 1 && (
                <div className="flex flex-wrap gap-2 pt-2">
                  {starters.map((s) => <button key={s} onClick={() => send(s)} className="min-h-11 rounded-lg border border-white/15 bg-white/[0.04] px-3 py-2 text-left text-sm text-white/85 transition hover:border-gold/60 hover:text-white">{s}</button>)}
                </div>
              )}
            </div>

            <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="relative border-t border-white/10 p-3">
              <div className="flex items-end gap-2 rounded-xl border border-white/15 bg-white/[0.06] p-2 focus-within:border-violet-soft">
                <textarea
                  ref={inputRef} rows={1} value={input} onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(input); } }}
                  placeholder="Ask about Tajweed, a surah, memorising…" aria-label="Your question"
                  className="max-h-28 min-h-11 flex-1 resize-none bg-transparent px-2 py-2 text-base text-white sm:text-[0.95rem] placeholder:text-white/40 focus:outline-none"
                />
                <button disabled={!input.trim() || busy} className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-[linear-gradient(135deg,#c9a54a,#f472b6)] text-night transition disabled:opacity-40" aria-label="Send">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </button>
              </div>
              <p className="mt-2 px-1 text-[0.7rem] leading-snug text-white/45">AI answers can be wrong. Check rulings and translations with your tutor or a qualified scholar.</p>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
