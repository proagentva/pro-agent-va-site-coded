import ScrollReveal from "../ScrollReveal";
import { wrap } from "../ui";
import AnalyticsChart from "./AnalyticsChart";

export default function MarketAnalyticsSection({ titleLead, titleHighlight, subtitle, stats, chart, sourceNote }) {
  return (
    <section className="relative border-t border-white/10 py-20 sm:py-28">
      <div className={`${wrap} max-w-3xl`}>
        <ScrollReveal>
          <p className="text-center text-xs font-semibold uppercase tracking-[0.25em] text-[#FF8A3D]">
            Market Analytics
          </p>
          <h2 className="mt-3 text-center font-heading text-2xl font-bold text-white sm:text-3xl">
            {titleLead} <span className="text-[#FF6A00]">{titleHighlight}</span>
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-center text-sm leading-relaxed text-[#A0A0A0]">{subtitle}</p>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {stats.map((s) => (
              <div key={s.label} className="rounded-2xl border border-white/[0.06] bg-white/[0.03] p-5 text-center">
                <p
                  className="font-heading text-3xl font-bold"
                  style={{
                    color: s.color === "blue" ? "#3B82F6" : "#FF6A00",
                    textShadow:
                      s.color === "blue" ? "0 0 12px rgba(59,130,246,0.5)" : "0 0 12px rgba(255,106,0,0.5)",
                  }}
                >
                  {s.value}
                </p>
                <p className="mt-2 text-xs leading-snug text-[#A0A0A0]">{s.label}</p>
              </div>
            ))}
          </div>

          {chart && (
            <div className="mt-8">
              <AnalyticsChart {...chart} />
            </div>
          )}

          <p className="mt-6 text-center text-[11px] text-[#555]">{sourceNote}</p>
        </ScrollReveal>
      </div>
    </section>
  );
}
