import { Target, Zap, Wallet, Layers } from "lucide-react";
import SectionLabel from "../SectionLabel";
import ScrollReveal from "../ScrollReveal";
import SplitReveal from "../SplitReveal";
import GlowCard from "../GlowCard";
import { wrap } from "../ui";

const cards = [
  { icon: Target, title: "Real Estate Specialists", body: "We only work with real estate professionals — no generic scripts, no learning curve." },
  { icon: Zap, title: "3–5X Faster Execution", body: "Lean, trained teams that move at the speed your pipeline needs." },
  { icon: Wallet, title: "Fraction of In-House Cost", body: "Full-function support without the overhead of full-time hires." },
  { icon: Layers, title: "Full-Funnel Coverage", body: "Outreach, data, marketing, and automation — one accountable partner." },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="relative py-28 sm:py-36">
      <div className={wrap}>
        <ScrollReveal>
          <SectionLabel>Why Pro Agent VA</SectionLabel>
        </ScrollReveal>
        <SplitReveal
          as="h2"
          className="mt-6 max-w-4xl font-heading text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl"
          lines={[[{ t: "The Difference Is in" }], [{ t: "How We Operate", o: true }]]}
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c, i) => (
            <GlowCard key={c.title} icon={c.icon} title={c.title} body={c.body} delay={(i % 4) * 0.08} />
          ))}
        </div>
      </div>
    </section>
  );
}