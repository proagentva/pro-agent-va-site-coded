import SectionLabel from "../SectionLabel";
import ScrollReveal from "../ScrollReveal";
import SplitReveal from "../SplitReveal";
import CountUp from "../CountUp";
import { wrap } from "../ui";

const stats = [
  { to: 500, suffix: "+", label: "Leads Generated Per Campaign" },
  { to: 10, suffix: "X", label: "Faster Outreach Execution" },
  { static: "24/7", label: "Automated Lead Follow-Up" },
  { to: 100, suffix: "%", label: "US Real Estate Focused" },
];

export default function Impact() {
  return (
    <section id="impact" className="relative py-24 sm:py-28">
      <div className={wrap}>
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#070710] p-10 sm:p-16">
          <div
            className="pointer-events-none absolute inset-0"
            style={{ background: "radial-gradient(80% 120% at 100% 0%, rgba(255,106,0,0.12), transparent 60%)" }}
          />
          <div className="relative">
            <ScrollReveal>
              <SectionLabel>The Impact</SectionLabel>
            </ScrollReveal>
            <SplitReveal
              as="h2"
              className="mt-6 max-w-3xl font-heading text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl"
              lines={[[{ t: "What " }, { t: "Our Support", o: true }, { t: " Means for Your Pipeline" }]]}
            />
            <ScrollReveal delay={0.1}>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A0A0A0]">
                Illustrative benchmarks based on typical outcomes for real estate outreach and marketing
                programs — actual results vary by market and offer.
              </p>
            </ScrollReveal>

            <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {stats.map((s, i) => (
                <ScrollReveal key={s.label} delay={i * 0.08}>
                  <div className="border-l border-white/10 pl-5">
                    {s.static ? (
                      <span className="font-heading text-5xl font-bold text-[#FF6A00] sm:text-6xl">{s.static}</span>
                    ) : (
                      <CountUp
                        to={s.to}
                        suffix={s.suffix}
                        className="font-heading text-5xl font-bold text-[#FF6A00] sm:text-6xl"
                      />
                    )}
                    <p className="mt-3 text-sm leading-snug text-[#A0A0A0]">{s.label}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}