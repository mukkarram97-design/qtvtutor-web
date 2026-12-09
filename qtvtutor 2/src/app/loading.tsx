// Route-change loader: a turning Rub el Hizb star.
export default function Loading() {
  return (
    <div className="grid min-h-[70vh] place-items-center bg-sage">
      <div className="flex flex-col items-center gap-4">
        <svg viewBox="0 0 200 200" className="h-16 w-16 animate-[spin_2.4s_linear_infinite] text-gold motion-reduce:animate-none" fill="none" stroke="currentColor" strokeWidth="6" aria-hidden>
          <path d="M45 45h110v110H45z" /><path d="M100 22.2L177.8 100 100 177.8 22.2 100z" />
        </svg>
        <p className="text-mist">Loading…</p>
      </div>
    </div>
  );
}
