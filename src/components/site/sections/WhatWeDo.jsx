import { Phone, Database, Globe, Megaphone, Bot } from "lucide-react";
import SectionLabel from "../SectionLabel";
import ScrollReveal from "../ScrollReveal";
import SplitReveal from "../SplitReveal";
import GlowCard from "../GlowCard";
import { wrap } from "../ui";

const services = [
  { icon: Phone, title: "Cold Calling & Lead Generation", body: "Trained callers turning cold lists into warm, ready-to-talk prospects." },
  { icon: Database, title: "Data Services", body: "Accurate data pulling, list building, and CRM management, done for you." },
  { icon: Globe, title: "Web & SEO", body: "Websites and search visibility built to bring in inbound leads." },
  { icon: Megaphone, title: "PPC & Meta Ads", body: "Paid campaigns engineered for qualified leads, not just clicks." },
  { icon: Bot, title: "AI Automations", body: "Automated follow-up and workflows that keep every lead engaged." },
];

export default function WhatWeDo() {
  return (
    <section id="services" className="relative py-28 sm:py-36">
      <div className={wrap}>
        <ScrollReveal>
          <SectionLabel>What We Do</SectionLabel>
        </ScrollReveal>
        <SplitReveal
          as="h2"
          className="mt-6 max-w-4xl font-heading text-[clamp(2rem,5.5vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-white"
          lines={[[{ t: "Five Core Services." }], [{ t: "One Seamless Growth Engine.", o: true }]]}
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <GlowCard
              key={s.title}
              icon={s.icon}
              title={s.title}
              body={s.body}
              tilt
              delay={(i % 3) * 0.08}
            >
              <div className="mt-5 flex items-center gap-2 text-sm font-medium text-[#FF6A00] opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                Learn more <span aria-hidden>→</span>
              </div>
            </GlowCard>
          ))}
        </div>
      </div>
    </section>
  );
}