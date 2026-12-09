import { site } from "@/lib/site";

/** App Store + Google Play badges, drawn in code (swap for the official SVGs from Apple/Google before launch). */
export default function StoreBadges({ dark = true }: { dark?: boolean }) {
  const base = `group inline-flex items-center gap-3 rounded-[10px] border px-4 py-2.5 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-0.5 ${dark ? "border-white/25 bg-black/60 text-white backdrop-blur hover:border-white/50" : "border-black bg-black text-white hover:shadow-lg"}`;
  return (
    <div className="flex flex-wrap gap-3">
      <a href={site.apps.ios} target="_blank" rel="noopener" className={base} aria-label="Download QTV Tutor on the App Store">
        <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden><path d="M16.37 12.7c-.02-2.33 1.9-3.45 1.99-3.5-1.08-1.59-2.77-1.8-3.37-1.83-1.43-.15-2.8.84-3.53.84-.73 0-1.85-.82-3.04-.8-1.56.03-3 .91-3.81 2.31-1.62 2.82-.41 7 1.17 9.29.77 1.12 1.69 2.38 2.9 2.33 1.17-.05 1.6-.75 3.01-.75 1.4 0 1.8.75 3.03.73 1.25-.02 2.04-1.14 2.81-2.27.88-1.3 1.25-2.56 1.27-2.63-.03-.01-2.43-.93-2.43-3.72zM14.06 5.86c.64-.78 1.08-1.86.96-2.94-.93.04-2.05.62-2.72 1.4-.6.69-1.12 1.79-.98 2.85 1.04.08 2.1-.53 2.74-1.31z"/></svg>
        <span className="leading-tight"><span className="block text-[0.7rem] opacity-80">Download on the</span><span className="block text-lg font-semibold -mt-0.5">App Store</span></span>
      </a>
      <a href={site.apps.android} target="_blank" rel="noopener" className={base} aria-label="Get QTV Tutor on Google Play">
        <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden>
          <path fill="#34A853" d="M3.6 1.8c-.3.3-.4.7-.4 1.2v18c0 .5.1.9.4 1.2l10-10.2z"/>
          <path fill="#FBBC04" d="M17 15.3l-3.4-3.3L17 8.7l4 2.3c1.1.6 1.1 1.7 0 2.3z"/>
          <path fill="#EA4335" d="M3.6 22.2c.4.4 1 .4 1.7.1L17 15.3 13.6 12z"/>
          <path fill="#4285F4" d="M17 8.7L5.3 1.7c-.7-.4-1.3-.3-1.7.1l10 10.2z"/>
        </svg>
        <span className="leading-tight"><span className="block text-[0.7rem] uppercase opacity-80">Get it on</span><span className="block text-lg font-semibold -mt-0.5">Google Play</span></span>
      </a>
    </div>
  );
}
