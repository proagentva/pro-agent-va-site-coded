import { Building2, TrendingUp, PhoneCall } from "lucide-react";
import SectionLabel from "../SectionLabel";
import ScrollReveal from "../ScrollReveal";
import SplitReveal from "../SplitReveal";
import GlowCard from "../GlowCard";
import { wrap } from "../ui";

const cards = [
  { icon: Building2, title: "Real Estate Agents & Brokers", body: "More qualified conversations and listings without adding headcount." },
  { icon: TrendingUp, title: "Real Estate Investors", body: "Consistent, scalable deal flow through outbound and data-driven targeting." },
  { icon: PhoneCall, title: "Wholesalers", body: "High-volume cold calling and lead lists built for speed to close." },
];

export default function WhoWeServe() {
  return (
    <section id="who-we-serve" className="relative py-28 sm:py-36">
      <div className={wrap}>
        <ScrollReveal>
          <SectionLabel>Who We Serve</SectionLabel>
        </ScrollReveal>
        <SplitReveal
          as="h2"
          className="mt-6 max-w-4xl font-heading text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl"
          lines={[[{ t: "Built " }, { t: "Exclusively", o: true }, { t: " for the " }, { t: "U.S.", o: true }, { t: " Real Estate Industry" }]]}
        />

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {cards.map((c, i) => (
            <GlowCard key={c.title} icon={c.icon} title={c.title} body={c.body} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
}