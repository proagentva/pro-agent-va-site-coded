import { motion, useTransform } from "framer-motion";

/**
 * Futuristic HUD-style overlays unique to each service.
 * Values are illustrative — not real Pro Agent VA metrics.
 */
const overlays = {
  "01": [
    { label: "OUTBOUND ENGINE", status: "ACTIVE", rows: [
      { k: "ACTIVE LEADS", v: "1,284" },
      { k: "QUALIFIED", v: "327" },
      { k: "APPOINTMENTS", v: "86" },
    ]},
  ],
  "02": [
    { label: "DATA PROCESSING", status: "LIVE", rows: [
      { k: "RECORDS", v: "48,920" },
      { k: "VERIFIED", v: "94.2%" },
      { k: "SKIP TRACE", v: "ON" },
    ]},
  ],
  "03": [
    { label: "WEB SYSTEM", status: "DEPLOYED", rows: [
      { k: "PAGES", v: "24" },
      { k: "Lighthouse", v: "98" },
      { k: "KEYWORDS", v: "180+" },
    ]},
  ],
  "04": [
    { label: "CAMPAIGN OPTIMIZATION", status: "ACTIVE", rows: [
      { k: "AD SETS", v: "12" },
      { k: "CTR", v: "4.7%" },
      { k: "ROAS", v: "3.2x" },
    ]},
  ],
  "05": [
    { label: "AUTOMATION SYSTEM", status: "RUNNING", rows: [
      { k: "WORKFLOWS", v: "18" },
      { k: "AI FOLLOW-UP", v: "ON" },
      { k: "TASKS / DAY", v: "2,400" },
    ]},
  ],
};

export default function ServiceOverlay({ num, localProgress }) {
  const data = overlays[num] || [];

  const opacity = useTransform(localProgress, [0.08, 0.2, 0.8, 0.92], [0, 1, 1, 0]);
  const x = useTransform(localProgress, [0.08, 0.2], [40, 0]);
  const y = useTransform(localProgress, [0.08, 0.2], [20, 0]);

  if (!data.length) return null;

  return (
    <motion.div
      style={{ opacity, x, y }}
      className="absolute right-0 top-1/2 z-20 hidden max-w-[220px] -translate-y-1/2 sm:block lg:max-w-[260px]"
    >
      {data.map((panel, pi) => (
        <div
          key={pi}
          className="rounded-xl border border-[#FF6A00]/20 bg-black/50 p-5 backdrop-blur-md"
          style={{ boxShadow: "0 0 40px -12px rgba(255,106,0,0.3)" }}
        >
          <div className="mb-4 flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#FF6A00]">
              {panel.label}
            </span>
            <span className="flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.15em] text-white/50">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF6A00] opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#FF6A00]" />
              </span>
              {panel.status}
            </span>
          </div>
          <div className="space-y-2.5">
            {panel.rows.map((row, ri) => (
              <div key={ri} className="flex items-baseline justify-between gap-3">
                <span className="text-[10px] font-medium uppercase tracking-[0.12em] text-white/40">
                  {row.k}
                </span>
                <span className="font-heading text-lg font-bold tabular-nums text-white">
                  {row.v}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-4 h-px w-full bg-gradient-to-r from-[#FF6A00]/40 via-white/10 to-transparent" />
          <div className="mt-3 flex items-center gap-1.5">
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
              <div
                key={i}
                className="h-3 flex-1 rounded-sm bg-[#FF6A00]"
                style={{ opacity: 0.15 + (i / 8) * 0.7 }}
              />
            ))}
          </div>
        </div>
      ))}
    </motion.div>
  );
}
