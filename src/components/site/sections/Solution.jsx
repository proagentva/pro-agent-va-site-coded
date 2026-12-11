import SectionLabel from "../SectionLabel";
import ScrollReveal from "../ScrollReveal";
import SplitReveal from "../SplitReveal";
import CountUp from "../CountUp";
import { wrap } from "../ui";

const stats = [
  { to: 6, suffix: "", label: "Core Service Lines" },
  { static: "3–5X", label: "Faster Execution", note: "Illustrative — individual results vary" },
  { to: 13, suffix: "+", label: "Real Estate Companies Served" },
];

export default function Solution() {
  return (
    <section id="solution" className="relative py-28 sm:py-36">
      <div
        className="pointer-events-none absolute left-0 top-1/4 h-[500px] w-[500px] rounded-full"
        style={{ background: "radial-gradient(closest-side, rgba(255,106,0,0.08), transparent)" }}
      />
      <div className={`${wrap} relative`}>
        <ScrollReveal>
          <SectionLabel>The Solution</SectionLabel>
        </ScrollReveal>
        <SplitReveal
          as="h2"
          className="mt-6 max-w-4xl font-heading text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl"
          lines={[[{ t: "One Partner." }], [{ t: "Every Function Your Business Needs to Grow.", o: true }]]}
        />
        <ScrollReveal delay={0.1}>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#A0A0A0] sm:text-lg">
            Pro Agent VA Services is a done-for-you growth team built exclusively for U.S. real estate
            professionals. We plug directly into your business as your outreach, marketing, and operations
            engine — so you can spend your time where it matters: with clients and closings.
          </p>
        </ScrollReveal>

        <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] sm:grid-cols-3">
          {stats.map((s, i) => (
            <ScrollReveal key={s.label} delay={i * 0.1} className="bg-[#0e0e0e]">
              <div className="flex h-full flex-col items-center justify-center px-6 py-14 text-center">
                {s.static ? (
                  <span className="font-heading text-6xl font-bold text-[#FF6A00] sm:text-7xl">{s.static}</span>
                ) : (
                  <CountUp
                    to={s.to}
                    prefix={s.prefix}
                    suffix={s.suffix}
                    className="font-heading text-6xl font-bold text-[#FF6A00] sm:text-7xl"
                  />
                )}
                <p className="mt-3 text-sm font-medium uppercase tracking-[0.15em] text-[#A0A0A0]">{s.label}</p>
                {s.note && <p className="mt-1 text-[11px] italic text-[#6b6b6b]">{s.note}</p>}
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.1}>
          <figure className="mt-10 rounded-2xl border border-[#FF6A00]/25 bg-gradient-to-br from-[#FF6A00]/10 to-transparent p-10 text-center">
            <blockquote className="mx-auto max-w-3xl font-heading text-2xl font-semibold leading-snug text-white sm:text-3xl">
              “Speed finds leads. Strategy finds deals. Consistency builds businesses.”
            </blockquote>
          </figure>
        </ScrollReveal>
      </div>
    </section>
  );
}