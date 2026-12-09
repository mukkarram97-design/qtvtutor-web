// Rub el Hizb — the 8-point star used to mark sections of the Quran.
export default function RubStar({ className = "", strokeWidth = 1 }: { className?: string; strokeWidth?: number }) {
  return (
    <svg viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth={strokeWidth} className={className} aria-hidden>
      <rect x="45" y="45" width="110" height="110" vectorEffect="non-scaling-stroke" />
      <rect x="45" y="45" width="110" height="110" transform="rotate(45 100 100)" vectorEffect="non-scaling-stroke" />
      <circle cx="100" cy="100" r="38" vectorEffect="non-scaling-stroke" />
      <circle cx="100" cy="100" r="6" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
