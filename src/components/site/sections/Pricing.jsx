import { Check, ArrowRight } from "lucide-react";
import SectionLabel from "../SectionLabel";
import ScrollReveal from "../ScrollReveal";
import SplitReveal from "../SplitReveal";
import MagneticButton from "../MagneticButton";
import { wrap, btnOrange, btnGhost } from "../ui";

const plans = [
  {
    name: "Starter",
    price: "$897",
    period: "/ month",
    features: ["Cold calling (part-time)", "Basic data & list building", "Monthly performance report", "Email support"],
    cta: "Get Started",
    highlight: false,
    btn: btnGhost,
  },
  {
    name: "Growth",
    price: "$1,997",
    period: "/ month",
    features: ["Full-time cold calling team", "Data services + CRM management", "Web presence & local SEO", "PPC or Meta ad management", "Priority support"],
    cta: "Get Started",
    highlight: true,
    btn: btnOrange,
  },
  {
    name: "Scale",
    price: "Custom",
    period: "pricing",
    features: ["Everything in Growth", "Multi-channel ad management", "AI automation & workflows", "Dedicated account manager", "Quarterly strategy reviews"],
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

        <div className="mt-16 grid items-stretch gap-6 lg:grid-cols-3">
          {plans.map((p, i) => (
            <ScrollReveal key={p.name} delay={i * 0.1} className={p.highlight ? "lg:-mt-4 lg:mb-0" : ""}>
              <div
                className={`relative flex h-full flex-col overflow-hidden rounded-3xl p-8 transition-all duration-500 ${
                  p.highlight
                    ? "border-2 border-[#FF6A00] bg-[#141414] shadow-[0_0_60px_-15px_rgba(255,106,0,0.5)]"
                    : "border border-white/10 bg-[#121212]"
                }`}
              >
                {p.highlight && (
                  <span className="absolute right-6 top-6 rounded-full bg-gradient-to-r from-[#FF6A00] to-[#FF8A3D] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                    Most Popular
                  </span>
                )}
                <h3 className="font-heading text-xl font-semibold text-white">{p.name}</h3>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="font-heading text-4xl font-bold text-white">{p.price}</span>
                  <span className="text-sm text-[#A0A0A0]">{p.period}</span>
                </div>
                <ul className="mt-8 flex-1 space-y-4">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-3">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#FF6A00]/15 text-[#FF6A00]">
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      <span className="text-sm text-[#A0A0A0]">{f}</span>
                    </li>
                  ))}
                </ul>
                <MagneticButton href="#contact" className={`${p.btn} mt-8 w-full`}>
                  {p.cta}
                  <ArrowRight className="h-4 w-4" />
                </MagneticButton>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}