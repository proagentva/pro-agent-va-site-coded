import { Check, ArrowRight } from "lucide-react";
import SectionLabel from "../SectionLabel";
import ScrollReveal from "../ScrollReveal";
import SplitReveal from "../SplitReveal";
import MagneticButton from "../MagneticButton";
import { wrap, btnOrange, btnGhost } from "../ui";

const plans = [
  {
    name: "Starter",
    price: "$433",
    period: "/ month",
    features: ["Cold Calling or Admin (20hrs/wk)", "Bundle both, save 5%"],
    cta: "Get Started",
    highlight: false,
    btn: btnGhost,
  },
  {
    name: "Growth",
    price: "$1,140",
    period: "/ month",
    features: ["Cold Calling + Admin & Data", "Social Media Handling", "Free Automation Setup + Maintenance"],
    cta: "Get Started",
    highlight: false,
    btn: btnGhost,
  },
  {
    name: "Scale",
    price: "$1,927",
    period: "/ month",
    features: ["Everything in Growth", "Performance Marketing + SEO", "Bookkeeping, all free add-ons"],
    cta: "Get Started",
    highlight: true,
    btn: btnOrange,
  },
  {
    name: "Elite",
    price: "$2,463",
    period: "/ month",
    features: ["Everything in Scale", "+ Dedicated Manager (Ops)", "Priority support"],
    cta: "Get Started",
    highlight: false,
    btn: btnGhost,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "pricing",
    features: ["Fully custom service mix", "Volume-based pricing", "Dedicated account team"],
    cta: "Talk to Us",
    highlight: false,
    btn: btnGhost,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-28 sm:py-36">
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(50% 40% at 50% 100%, rgba(255,106,0,0.10), transparent 70%)" }}
      />
      <div className={`${wrap} relative`}>
        <ScrollReveal>
          <SectionLabel>Packages</SectionLabel>
        </ScrollReveal>
        <SplitReveal
          as="h2"
          className="mt-6 max-w-4xl font-heading text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl"
          lines={[[{ t: "Flexible Packages Built to Fit" }], [{ t: "Your Growth Stage", o: true }]]}
        />

        <div className="mt-16 grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {plans.map((p, i) => (
            <ScrollReveal key={p.name} delay={i * 0.08} className={p.highlight ? "lg:-mt-4 lg:mb-0" : ""}>
              <div
                className={`relative flex h-full flex-col overflow-hidden rounded-3xl p-7 transition-all duration-500 ${
                  p.highlight
                    ? "border-2 border-[#FF6A00] bg-[#141414] shadow-[0_0_60px_-15px_rgba(255,106,0,0.5)]"
                    : "border border-white/10 bg-[#121212]"
                }`}
              >
                {p.highlight && (
                  <span className="absolute right-5 top-5 rounded-full bg-gradient-to-r from-[#FF6A00] to-[#FF8A3D] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                    Most Popular
                  </span>
                )}
                <h3 className="font-heading text-lg font-semibold text-white">{p.name}</h3>
                <div className="mt-3 flex items-baseline gap-1.5">
                  <span className="font-heading text-3xl font-bold text-white">{p.price}</span>
                  <span className="text-xs text-[#A0A0A0]">{p.period}</span>
                </div>
                <ul className="mt-6 flex-1 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-2.5">
                      <span className="mt-0.5 grid h-4.5 w-4.5 shrink-0 place-items-center rounded-full bg-[#FF6A00]/15 text-[#FF6A00]">
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      <span className="text-xs text-[#A0A0A0]">{f}</span>
                    </li>
                  ))}
                </ul>
                <MagneticButton href="/pricing" className={`${p.btn} mt-6 w-full text-xs`}>
                  {p.cta}
                </MagneticButton>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.1}>
          <div className="mt-10 flex justify-center">
            <MagneticButton href="/pricing" className="text-sm font-semibold text-[#FF8A3D] hover:underline">
              See full pricing &amp; what's included
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
