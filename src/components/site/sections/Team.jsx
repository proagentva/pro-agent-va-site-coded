import { Linkedin } from "lucide-react";
import SectionLabel from "../SectionLabel";
import ScrollReveal from "../ScrollReveal";
import SplitReveal from "../SplitReveal";
import GlowCard from "../GlowCard";
import { wrap } from "../ui";
import saifHeadshot from "@/assets/team/saif-headshot.webp";

const stats = [
  { value: "400,000+", label: "Calls Made" },
  { value: "$1.2M+", label: "Client Revenue Generated" },
  { value: "7", label: "Years Real Estate Ops" },
  { value: "13+", label: "Real Estate Companies Served" },
  { value: "50+", label: "Automation Projects Delivered" },
];

const team = [
  {
    name: "Hassan Qureshi",
    title: "Director of Operations & Quality Assurance",
    bio: "Hassan keeps every moving part of ProAgent VA running in sync — coordinating across teams and making sure every deliverable clears the bar before it reaches a client.",
  },
  {
    name: "Harris Ullah Khan",
    title: "Lead, Web & AI Search Optimization",
    bio: "Harris leads web development, SEO, and AI-engine optimization — making sure ProAgent VA and its clients show up wherever people are searching, whether that's Google or an AI assistant.",
  },
  {
    name: "Wajeeh Ul Hassan",
    title: "Performance Marketing Lead",
    bio: "Wajeeh runs paid acquisition end-to-end — Google PPC and Meta campaigns built for measurable, scalable growth.",
  },
  {
    name: "Faryal Arif",
    title: "Operations & Accounts Manager",
    bio: "Faryal keeps the administrative and financial backbone of ProAgent VA organized, accurate, and running smoothly.",
  },
];

function initials(name) {
  return name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default function Team() {
  return (
    <section id="team" className="relative py-28 sm:py-36">
      <div className={wrap}>
        <ScrollReveal>
          <SectionLabel>Our Team</SectionLabel>
        </ScrollReveal>
        <SplitReveal
          as="h2"
          className="mt-6 max-w-4xl font-heading text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl"
          lines={[[{ t: "The People Behind" }], [{ t: "Your Pipeline", o: true }]]}
        />

        {/* Founder */}
        <div className="mt-16 grid gap-10 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-16">
          <ScrollReveal className="flex flex-col items-center lg:items-start">
            <div className="relative h-56 w-56 shrink-0 animate-float-drift sm:h-64 sm:w-64">
              <div
                className="pointer-events-none absolute -inset-6 rounded-full opacity-80 blur-xl"
                style={{
                  background:
                    "radial-gradient(circle, rgba(255,106,0,0.55) 0%, rgba(255,106,0,0.15) 45%, transparent 70%)",
                }}
              />
              <div className="relative h-full w-full overflow-hidden rounded-full border-[3px] border-[#FF6A00]/60 shadow-[0_0_40px_rgba(255,106,0,0.35)]">
                <img
                  src={saifHeadshot}
                  alt="Saif Shah, Founder & CEO of ProAgent VA"
                  className="h-full w-full object-cover"
                  draggable={false}
                />
              </div>
            </div>
            <div className="mt-6 text-center lg:text-left">
              <p className="font-heading text-xl font-bold text-white">Saif Shah</p>
              <p className="text-sm font-semibold text-[#FF8A3D]">Founder &amp; CEO</p>
              <p className="mt-1 text-xs uppercase tracking-[0.15em] text-[#6b6b6b]">
                Real Estate Ops, Built to Scale
              </p>
              <a
                href="https://www.linkedin.com/in/saifshah24/"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor
                className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#3B82F6] transition-colors hover:text-[#6ba3f5]"
              >
                <Linkedin className="h-4 w-4" /> Connect on LinkedIn
              </a>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <p className="text-base leading-relaxed text-[#A0A0A0] sm:text-lg">
              Saif Shah is the Founder &amp; CEO of ProAgent VA. He's spent seven years immersed in U.S. real
              estate operations — working across 13+ real estate companies on everything from lead generation
              and acquisitions to transaction coordination — and is a hands-on AI practitioner who has
              personally built and executed the automation workflows his team runs today. Saif built ProAgent
              VA to deliver true 360-degree support for real estate businesses at any stage, from brand-new
              investors to established teams running multi-layered operations.
            </p>
            <figure className="mt-6 rounded-2xl border-l-2 border-[#FF6A00] bg-white/[0.03] p-6">
              <blockquote className="font-heading text-base font-medium leading-snug text-white sm:text-lg">
                "Having worked across 13+ real estate companies, I saw the same gap everywhere — teams still
                running the old way while AI was changing the game daily — so I built ProAgent VA to bring
                automation and granular data analysis into every process, because you can't fix what you can't
                see."
              </blockquote>
              <figcaption className="mt-3 text-sm text-[#A0A0A0]">— Saif Shah, Founder &amp; CEO</figcaption>
            </figure>
          </ScrollReveal>
        </div>

        {/* Stat strip */}
        <ScrollReveal delay={0.15}>
          <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-5">
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-5 text-center"
              >
                <p className="font-heading text-xl font-bold text-[#FF6A00] sm:text-2xl">{s.value}</p>
                <p className="mt-1 text-[11px] uppercase leading-snug tracking-[0.08em] text-[#A0A0A0]">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* Team roster */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m, i) => (
            <GlowCard key={m.name} delay={i * 0.1}>
              <div className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-[#FF6A00] to-[#FF8A3D] text-sm font-bold text-white">
                {initials(m.name)}
              </div>
              <h3 className="mt-4 font-heading text-base font-semibold text-white">{m.name}</h3>
              <p className="mt-1 text-xs font-medium uppercase tracking-wide text-[#FF8A3D]">{m.title}</p>
              <p className="mt-3 text-sm leading-relaxed text-[#A0A0A0]">{m.bio}</p>
            </GlowCard>
          ))}
        </div>
      </div>
    </section>
  );
}
