/** Custom Ustadh AI mark: an open Mushaf cradled by a crescent, with a spark of guidance. */
export default function UstadhIcon({ size = 30, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className} aria-hidden>
      <path d="M34.5 8.5A17 17 0 1039.5 33 14 14 0 0134.5 8.5z" fill="url(#uc)" opacity=".95" />
      <path d="M24 19.5c-3-2.2-7.2-2.8-11-2v15c3.8-.8 8 0 11 2 3-2 7.2-2.8 11-2v-15c-3.8-.8-8-.2-11 2z" fill="#fff" />
      <path d="M24 19.5v15" stroke="#0c2e25" strokeWidth="1.4" />
      <path d="M15.5 21.5c2.2-.2 4.4.2 6 1M15.5 25c2.2-.2 4.4.2 6 1M26.5 22.5c1.6-.8 3.8-1.2 6-1M26.5 26c1.6-.8 3.8-1.2 6-1" stroke="#7c3aed" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M36 6l1.2 2.8L40 10l-2.8 1.2L36 14l-1.2-2.8L32 10l2.8-1.2z" fill="#f3e3b0" />
      <defs>
        <linearGradient id="uc" x1="6" y1="6" x2="40" y2="42" gradientUnits="userSpaceOnUse"><stop stopColor="#e6d19a" /><stop offset="1" stopColor="#c9a54a" /></linearGradient>
      </defs>
    </svg>
  );
}
