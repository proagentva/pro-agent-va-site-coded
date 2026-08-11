import { Clock, Activity, DollarSign } from "lucide-react";
import SectionLabel from "../SectionLabel";
import ScrollReveal from "../ScrollReveal";
import SplitReveal from "../SplitReveal";
import GlowCard from "../GlowCard";
import { wrap } from "../ui";

const cards = [
  { icon: Clock, title: "No Time to Prospect", body: "Hours vanish into cold calling and lead follow-up instead of closing." },
  { icon: Activity, title: "Inconsistent Lead Flow", body: "Ads and outreach run in bursts, not as a repeatable system." },
  { icon: DollarSign, title: "Rising Cost of Doing It Alone", body: "Hiring in-house staff for every function is slow and expensive." },
];

export default function Challenge() {
  return (
    <section id="challenge" className="relative py-28 sm:py-36">
      <div className={wrap}>
        <ScrollReveal>
          <SectionLabel>The Challenge</SectionLabel>
        </ScrollReveal>
        <SplitReveal
          as="h2"
          className="mt-6 max-w-4xl font-heading text-[clamp(2rem,5.5vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-white"
          lines={[[{ t: "Real Estate " }, { t: "Professionals", o: true }, { t: " Are Stretched Too Thin" }]]}
        />
        <ScrollReveal delay={0.1}>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#A0A0A0] sm:text-lg">
            Between prospecting, follow-ups, marketing, and admin work, the highest-value activity — closing
            deals — keeps getting pushed to the bottom of the list.
          </p>
        </ScrollReveal>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {cards.map((c, i) => (
            <GlowCard key={c.title} icon={c.icon} title={c.title} body={c.body} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
}