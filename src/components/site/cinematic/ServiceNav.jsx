import { motion } from "framer-motion";

/**
 * Persistent vertical service navigation indicator.
 * Shows all 5 services, highlights the active one, and allows
 * clicking to smoothly scroll to that chapter.
 */
export default function ServiceNav({ services, activeIndex, onNavigate }) {
  return (
    <div className="pointer-events-none absolute right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-1 lg:flex xl:right-8">
      {/* vertical track */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-white/10" />
      {services.map((s, i) => {
        const active = i === activeIndex;
        return (
          <button
            key={s.num}
            onClick={() => onNavigate(i)}
            data-cursor
            className="pointer-events-auto group relative flex items-center justify-end gap-3 py-2.5 pl-8"
            aria-label={`Go to ${s.title}`}
          >
            {/* label */}
            <span
              className={`whitespace-nowrap font-heading text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-500 ${
                active
                  ? "text-[#FF6A00] opacity-100"
                  : "text-white/40 opacity-0 group-hover:opacity-100"
              }`}
            >
              {s.navLabel}
            </span>
            {/* dot */}
            <span className="relative flex h-3 w-3 items-center justify-center">
              {active && (
                <motion.span
                  layoutId="serviceNavRing"
                  className="absolute inset-0 rounded-full border border-[#FF6A00]"
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                />
              )}
              <span
                className={`h-1.5 w-1.5 rounded-full transition-all duration-500 ${
                  active
                    ? "scale-125 bg-[#FF6A00] shadow-[0_0_12px_rgba(255,106,0,0.8)]"
                    : "bg-white/30 group-hover:bg-white/60"
                }`}
              />
            </span>
            {/* number */}
            <span
              className={`font-heading text-[9px] font-bold tabular-nums transition-colors duration-500 ${
                active ? "text-[#FF6A00]" : "text-white/25"
              }`}
            >
              {s.num}
            </span>
          </button>
        );
      })}
    </div>
  );
}
