import { X, Check } from "lucide-react";
import SectionLabel from "../SectionLabel";
import ScrollReveal from "../ScrollReveal";
import SplitReveal from "../SplitReveal";
import MagneticButton from "../MagneticButton";
import { wrap, btnOrange } from "../ui";

const notFor = [
  "You're looking for the cheapest possible VA and treat cost as the only decision factor",
  "You want a single generalist doing five jobs badly instead of a coordinated team doing five jobs well",
  "You're not ready to hand off real ownership of a process — micromanaging every call and email defeats the purpose",
  "You need a one-off, one-time task with no ongoing system behind it",
  "You're not yet doing enough deal volume to need a dedicated growth engine",
];

const strongFit = [
  "You're a real estate agent, investor, or wholesaler ready to scale past what you can personally handle",
  "You want systems and data behind your decisions, not guesswork",
  "You're ready to delegate the operational grind so you can focus on closing",
  "You value a long-term growth partner over a short-term task-doer",
];

export default function WhoNotFor() {
  return (
    <section id="fit-check" className="relative py-28 sm:py-36">
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(55% 45% at 20% 20%, rgba(255,106,0,0.07), transparent 70%)" }}
      />
      <div className={`${wrap} relative`}>
        <ScrollReveal>
          <SectionLabel>Fit Check</SectionLabel>
        </ScrollReveal>
        <SplitReveal
          as="h2"
          className="mt-6 max-w-3xl font-heading text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl"
          lines={[[{ t: "Not Every Business Is" }], [{ t: "the " }, { t: "Right Fit", o: true }, { t: " — And That's Okay" }]]}
        />
        <ScrollReveal delay={0.1}>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#A0A0A0] sm:text-lg">
            ProAgent VA is built for real estate businesses that are ready to run like a real operation, not a
            side hustle held together with duct tape. We're upfront about who that is — and who it isn't.
          </p>
        </ScrollReveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          <ScrollReveal delay={0.1}>
            <div className="h-full rounded-2xl border border-red-500/20 bg-white/[0.03] p-7 sm:p-8">
              <p className="flex items-center gap-2 font-heading text-base font-bold text-red-400/90">
                <X className="h-4 w-4" strokeWidth={3} /> Probably not for you if
              </p>
              <ul className="mt-5 space-y-3">
                {notFor.map((item) => (
                  <li key={item} className="text-sm leading-relaxed text-[#c9c9c9]">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="h-full rounded-2xl border border-[#FF6A00]/25 bg-white/[0.03] p-7 sm:p-8">
              <p className="flex items-center gap-2 font-heading text-base font-bold text-[#FF8A3D]">
                <Check className="h-4 w-4" strokeWidth={3} /> A strong fit if
              </p>
              <ul className="mt-5 space-y-3">
                {strongFit.map((item) => (
                  <li key={item} className="text-sm leading-relaxed text-[#c9c9c9]">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal delay={0.1}>
          <div className="mt-12 flex justify-center">
            <MagneticButton href="#contact" className={btnOrange}>
              Schedule a Discovery Call
            </MagneticButton>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
