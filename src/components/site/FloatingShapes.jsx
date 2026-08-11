export default function FloatingShapes() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <svg
        className="spin-slow absolute left-[6%] top-[18%] h-24 w-24 text-[#FF6A00]/25 sm:h-32 sm:w-32"
        viewBox="0 0 100 100"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      >
        <circle cx="50" cy="50" r="48" strokeDasharray="3 7" />
        <circle cx="50" cy="50" r="34" strokeDasharray="1 5" />
      </svg>
      <svg
        className="spin-rev absolute right-[8%] top-[55%] h-28 w-28 text-white/12 sm:h-40 sm:w-40"
        viewBox="0 0 100 100"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      >
        <rect x="12" y="12" width="76" height="76" strokeDasharray="4 8" rx="6" />
      </svg>
      <svg
        className="spin-slow absolute bottom-[8%] left-[14%] h-16 w-16 text-[#FF8A3D]/30 sm:h-20 sm:w-20"
        viewBox="0 0 100 100"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      >
        <polygon points="50,8 92,78 8,78" strokeDasharray="2 6" />
      </svg>
    </div>
  );
}