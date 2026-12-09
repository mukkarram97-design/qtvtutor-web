// Code-built device frames + mini dashboards. Sharp at any size, no image files.

export function Laptop({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <div className="relative mx-auto w-[88%] rounded-t-[18px] border-[10px] border-b-0 border-[#1b1f23] bg-[#1b1f23] shadow-2xl">
        <div className="absolute left-1/2 top-[-6px] h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#3a3f45]" />
        <div className="aspect-[16/10] overflow-hidden rounded-t-[6px] bg-[#0a1915]">{children}</div>
      </div>
      <div className="relative h-4 rounded-b-[14px] bg-[linear-gradient(#d9dde1,#9aa0a6)] shadow-[0_30px_40px_-20px_rgba(0,0,0,.5)]">
        <div className="absolute left-1/2 top-0 h-1.5 w-24 -translate-x-1/2 rounded-b-md bg-[#80868b]" />
      </div>
    </div>
  );
}

export function Phone({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative rounded-[34px] border-[7px] border-[#1b1f23] bg-[#1b1f23] shadow-[0_40px_60px_-25px_rgba(0,0,0,.6)] ${className}`}>
      <div className="absolute left-1/2 top-2 z-10 h-4 w-16 -translate-x-1/2 rounded-full bg-black" />
      <div className="aspect-[9/19] overflow-hidden rounded-[27px] bg-[#0a1915]">{children}</div>
    </div>
  );
}

export function Tablet({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative rounded-[26px] border-[10px] border-[#1b1f23] bg-[#1b1f23] shadow-[0_40px_70px_-30px_rgba(0,0,0,.6)] ${className}`}>
      <div className="aspect-[4/3] overflow-hidden rounded-[16px] bg-[#0a1915]">{children}</div>
    </div>
  );
}

/* ---------- mini screens ---------- */

const Bar = ({ w, c = "bg-white/15" }: { w: string; c?: string }) => <span className={`block h-1.5 rounded ${c}`} style={{ width: w }} />;

export function StudentScreen() {
  return (
    <div className="flex h-full text-white">
      <div className="flex w-[11%] flex-col items-center gap-3 border-r border-white/5 py-3">
        {["bg-violet", "bg-emerald", "bg-white/20", "bg-white/20", "bg-white/20", "bg-rose"].map((c, i) => <span key={i} className={`h-2.5 w-2.5 rounded ${c}`} />)}
      </div>
      <div className="flex-1 space-y-2.5 p-3">
        <div className="grid grid-cols-4 gap-2">
          {["#7c3aed", "#1d9a74", "#f472b6", "#38bdf8"].map((c) => (
            <div key={c} className="rounded-md bg-white/[0.05] p-1.5">
              <span className="block h-2.5 w-2.5 rounded-full" style={{ background: c }} />
              <svg viewBox="0 0 60 18" className="mt-1 w-full"><path d="M0 14 C10 4, 18 16, 28 9 S 46 2, 60 6" fill="none" stroke={c} strokeWidth="2" /></svg>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-[2fr_1fr] gap-2">
          <div className="relative overflow-hidden rounded-md bg-[linear-gradient(135deg,#123a30,#1d1a3a)] p-2">
            <p className="arabic text-right text-[0.7rem] leading-relaxed text-gold-soft">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</p>
            <p className="arabic text-right text-[0.6rem] leading-relaxed text-white/80">تَبَٰرَكَ ٱلَّذِى بِيَدِهِ ٱلْمُلْكُ</p>
            <svg viewBox="0 0 160 40" className="mt-1 w-full"><defs><linearGradient id="sg" x1="0" x2="1"><stop offset="0" stopColor="#1d9a74" /><stop offset="1" stopColor="#f472b6" /></linearGradient></defs><path d="M0 34 C 30 20, 50 30, 80 18 S 130 6, 160 4" fill="none" stroke="url(#sg)" strokeWidth="2.5" /><path d="M0 34 C 30 20, 50 30, 80 18 S 130 6, 160 4 V40 H0z" fill="url(#sg)" opacity=".15" /></svg>
          </div>
          <div className="grid place-items-center rounded-md bg-white/[0.05]">
            <svg viewBox="0 0 40 40" className="h-14 w-14 -rotate-90"><circle cx="20" cy="20" r="15" fill="none" stroke="#ffffff15" strokeWidth="6" /><circle cx="20" cy="20" r="15" fill="none" stroke="#7c3aed" strokeWidth="6" strokeDasharray="94" strokeDashoffset="20" /><circle cx="20" cy="20" r="15" fill="none" stroke="#f472b6" strokeWidth="6" strokeDasharray="94" strokeDashoffset="78" /></svg>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2">
          <div className="flex h-12 items-end gap-0.5 rounded-md bg-white/[0.05] p-1.5">{[40, 60, 35, 80, 55, 90, 70, 100, 65].map((h, i) => <span key={i} className="flex-1 rounded-sm bg-[linear-gradient(#7c3aed,#1d9a74)]" style={{ height: `${h}%` }} />)}</div>
          <div className="grid grid-cols-6 gap-0.5 rounded-md bg-white/[0.05] p-1.5">{Array.from({ length: 24 }).map((_, i) => <span key={i} className={`rounded-[2px] ${["bg-emerald", "bg-violet", "bg-rose", "bg-white/10", "bg-amber-400"][(i * 7) % 5]}`} />)}</div>
          <div className="space-y-1.5 rounded-md bg-white/[0.05] p-1.5"><Bar w="80%" /><Bar w="60%" c="bg-emerald/60" /><Bar w="70%" /><Bar w="45%" c="bg-violet/70" /></div>
        </div>
      </div>
    </div>
  );
}

export function ParentPhoneScreen() {
  return (
    <div className="space-y-2.5 p-3 pt-7 text-white">
      <p className="text-[0.55rem] text-white/50">Daily report</p>
      <div className="grid place-items-center rounded-lg bg-white/[0.05] py-2">
        <svg viewBox="0 0 40 40" className="h-16 w-16 -rotate-90"><circle cx="20" cy="20" r="15" fill="none" stroke="#ffffff15" strokeWidth="5" /><circle cx="20" cy="20" r="15" fill="none" stroke="url(#pg)" strokeWidth="5" strokeDasharray="94" strokeDashoffset="14" strokeLinecap="round" /><defs><linearGradient id="pg"><stop offset="0" stopColor="#1d9a74" /><stop offset="1" stopColor="#f472b6" /></linearGradient></defs></svg>
      </div>
      {["Attended ✓", "Sabaq: 5 lines", "Tajweed: 9/10"].map((t, i) => (
        <div key={t} className="flex items-center gap-2 rounded-md bg-white/[0.05] p-1.5 text-[0.55rem]"><span className={`h-3 w-3 rounded ${["bg-emerald", "bg-violet", "bg-rose"][i]}`} />{t}</div>
      ))}
      <svg viewBox="0 0 100 40" className="w-full"><path d="M0 35 C 20 25, 35 30, 50 18 S 80 8, 100 4 V40 H0z" fill="#7c3aed" opacity=".35" /><path d="M0 35 C 20 25, 35 30, 50 18 S 80 8, 100 4" fill="none" stroke="#a78bfa" strokeWidth="2" /></svg>
    </div>
  );
}

export function ParentTabletScreen() {
  return (
    <div className="flex h-full text-white">
      <div className="flex w-[9%] flex-col items-center gap-2.5 border-r border-white/5 py-3">{Array.from({ length: 6 }).map((_, i) => <span key={i} className={`h-2 w-2 rounded ${i === 0 ? "bg-violet" : "bg-white/20"}`} />)}</div>
      <div className="flex-1 p-3">
        <div className="relative mb-3 flex items-center justify-between px-2">
          <span className="absolute inset-x-4 top-1/2 h-0.5 bg-[linear-gradient(90deg,#7c3aed,#38bdf8,#f97316,#ffffff20)]" />
          {["#7c3aed", "#38bdf8", "#f97316", "#ffffff40"].map((c) => <span key={c} className="relative h-3 w-3 rounded-full border-2 border-[#0a1915]" style={{ background: c }} />)}
        </div>
        <div className="grid grid-cols-[1.2fr_1fr] gap-2">
          <div className="space-y-2">
            <div className="grid grid-cols-4 gap-1.5">{["▶", "✎", "☾", "✓"].map((s, i) => <span key={s} className={`grid h-7 place-items-center rounded-md text-[0.6rem] ${i === 0 ? "bg-violet/40 ring-1 ring-violet" : "bg-white/[0.06]"}`}>{s}</span>)}</div>
            <div className="h-1.5 rounded bg-[linear-gradient(90deg,#7c3aed,#f472b6)]" />
            <div className="space-y-1.5 rounded-md bg-white/[0.05] p-2"><Bar w="70%" /><Bar w="50%" /><Bar w="60%" c="bg-emerald/60" /></div>
          </div>
          <div className="relative overflow-hidden rounded-md bg-[linear-gradient(160deg,#1d9a74,#0c2e25_50%,#7c3aed)] p-2">
            <span className="arabic block text-right text-lg text-gold-soft">ٱلْفَاتِحَة</span>
            <span className="absolute bottom-2 left-1/2 grid h-6 w-6 -translate-x-1/2 place-items-center rounded-full bg-white/90 text-[0.6rem] text-night">▶</span>
          </div>
        </div>
        <div className="mt-2 flex h-10 items-end gap-0.5 rounded-md bg-white/[0.05] p-1.5">{[30, 45, 25, 55, 40, 65, 50, 80, 60, 90, 75, 100].map((h, i) => <span key={i} className="flex-1 rounded-sm" style={{ height: `${h}%`, background: ["#7c3aed", "#38bdf8", "#f472b6", "#fbbf24"][i % 4] }} />)}</div>
      </div>
    </div>
  );
}

export function TeacherScreen() {
  return (
    <div className="grid h-full grid-cols-[1.3fr_1fr] gap-2 p-3 text-white">
      <div className="relative overflow-hidden rounded-lg bg-[linear-gradient(145deg,#14352c,#1d1a3a)]">
        <span className="absolute left-2 top-2 flex items-center gap-1 rounded bg-rose px-1.5 py-0.5 text-[0.5rem] font-bold">● LIVE</span>
        <p className="arabic absolute inset-x-3 top-1/3 text-center text-base leading-loose text-white/90">
          قُلْ <span className="rounded bg-violet/50 px-1">هُوَ</span> ٱللَّهُ <span className="rounded bg-emerald/50 px-1">أَحَدٌ</span>
        </p>
        <div className="absolute bottom-2 right-2 h-10 w-14 rounded-md border border-white/20 bg-white/10" />
      </div>
      <div className="space-y-1.5">
        {["Aisha", "Yusuf", "Maryam", "Ibrahim"].map((n, i) => (
          <div key={n} className="flex items-center gap-1.5 rounded-md bg-white/[0.05] p-1.5 text-[0.55rem]">
            <span className="h-4 w-4 rounded-full" style={{ background: ["#1d9a74", "#7c3aed", "#f472b6", "#38bdf8"][i] }} />{n}
            <span className="ml-auto h-1 w-8 rounded bg-white/15"><span className="block h-full rounded bg-emerald" style={{ width: `${[90, 60, 75, 40][i]}%` }} /></span>
          </div>
        ))}
      </div>
    </div>
  );
}
