import { Eye, Users, Sparkles } from "lucide-react";
import PageShell from "@/components/site/PageShell";
import SectionLabel from "@/components/site/SectionLabel";
import ScrollReveal from "@/components/site/ScrollReveal";
import SplitReveal from "@/components/site/SplitReveal";
import GlowCard from "@/components/site/GlowCard";
import MagneticButton from "@/components/site/MagneticButton";
import { wrap, btnOrange } from "@/components/site/ui";
import usePageMeta from "@/hooks/usePageMeta";

const beliefs = [
  {
    icon: Eye,
    title: "You Can't Fix What You Can't See",
    body: "Most real estate operators are flying blind on where their time, leads, and money are actually going. We believe granular, process-level visibility — powered by the right systems and the right people — is what separates businesses that scale from businesses that stall.",
  },
  {
    icon: Users,
    title: "Support Should Be a Team, Not a Freelancer",
    body: "ProAgent VA clients don't get a single generalist juggling five jobs badly. They get a coordinated team — cold calling, data management, web & SEO, paid ads, automations, and admin/bookkeeping — working together under one point of contact.",
  },
  {
    icon: Sparkles,
    title: "AI Is Leverage, Not a Buzzword",
    body: "We don't bolt AI onto old processes for the sake of it. We rebuild processes around what AI and automation can now do, so our clients get outcomes that weren't possible even two years ago.",
  },
];

const whoWeServe = [
  { title: "Real Estate Agents & Brokers", body: "More qualified conversations and listings, without adding headcount." },
  { title: "Real Estate Investors", body: "Consistent, scalable deal flow through outbound and data-driven targeting." },
  { title: "Wholesalers & Service-Based Businesses", body: "Back-office support that scales with deal volume, not against it." },
];

export default function About() {
  usePageMeta({
    title: "About Us | Pro Agent VA Services",
    description:
      "ProAgent VA is a 360-degree virtual support agency built exclusively for U.S. real estate investors, agents, and service-based businesses.",
    path: "/about",
  });

  return (
    <PageShell>
      <section className="relative overflow-hidden pt-40 pb-24 sm:pt-48 sm:pb-32">
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(60% 50% at 50% 0%, rgba(255,106,0,0.14), transparent 70%)" }}
        />
        <div className={`${wrap} relative`}>
          <ScrollReveal>
            <SectionLabel>About Us</SectionLabel>
          </ScrollReveal>
          <SplitReveal
            as="h1"
            className="mt-6 max-w-4xl font-heading text-[clamp(2.25rem,6.5vw,4.75rem)] font-bold leading-[1.02] tracking-tight text-white"
            lines={[[{ t: "Your " }, { t: "Growth Partner", o: true }], [{ t: "for U.S. Real Estate" }]]}
          />
          <ScrollReveal delay={0.1}>
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-[#A0A0A0] sm:text-lg">
              ProAgent VA is a 360-degree virtual support agency built exclusively for U.S. real estate
              investors, agents, and service-based businesses — from brand-new operators to established teams
              running multi-layered operations.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="relative py-20 sm:py-28">
        <div className={`${wrap} max-w-3xl`}>
          <ScrollReveal>
            <SectionLabel>Our Story</SectionLabel>
            <p className="mt-6 text-base leading-relaxed text-[#A0A0A0] sm:text-lg">
              Saif Shah founded ProAgent VA after seven years and 400,000+ calls of hands-on experience across
              13+ U.S. real estate companies — running the full operations stack, from lead generation and
              acquisitions to transaction coordination.
            </p>
            <p className="mt-5 text-base leading-relaxed text-[#A0A0A0] sm:text-lg">
              That experience surfaced a pattern: most real estate businesses are still operating the old way,
              unaware of how much AI and granular data analysis could be doing for them. Saif built ProAgent VA
              to close that gap, process by process — bringing automation and data-driven decision-making into
              the back office of real estate businesses that don't have the time, team, or tools to build it
              themselves.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="relative py-20 sm:py-28">
        <div className={wrap}>
          <ScrollReveal>
            <SectionLabel>What We Believe</SectionLabel>
            <SplitReveal
              as="h2"
              className="mt-6 max-w-3xl font-heading text-3xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl"
              lines={[[{ t: "The Principles Behind" }], [{ t: "Every Engagement", o: true }]]}
            />
          </ScrollReveal>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {beliefs.map((b, i) => (
              <GlowCard key={b.title} icon={b.icon} title={b.title} body={b.body} delay={i * 0.1} />
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-20 sm:py-28">
        <div className={wrap}>
          <ScrollReveal>
            <SectionLabel>Who We Serve</SectionLabel>
          </ScrollReveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {whoWeServe.map((w, i) => (
              <ScrollReveal key={w.title} delay={i * 0.1}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-7">
                  <h3 className="font-heading text-lg font-semibold text-white">{w.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A0A0A0]">{w.body}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-20 sm:py-28">
        <div className={`${wrap} max-w-3xl`}>
          <ScrollReveal>
            <SectionLabel>Our Team</SectionLabel>
            <p className="mt-6 text-base leading-relaxed text-[#A0A0A0] sm:text-lg">
              ProAgent VA is led by Saif Shah (Founder &amp; CEO) alongside a dedicated team spanning
              operations &amp; QA, web/SEO/AI search optimization, performance marketing, and admin &amp;
              accounts — a coordinated team, not a rotating cast of freelancers.
            </p>
            <a href="/#team" data-cursor className="mt-5 inline-block text-sm font-semibold text-[#FF8A3D] hover:underline">
              Meet the team →
            </a>
          </ScrollReveal>
        </div>
      </section>

      <section className="relative py-20 sm:py-28">
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(50% 40% at 50% 100%, rgba(255,106,0,0.1), transparent 70%)" }}
        />
        <div className={`${wrap} relative max-w-3xl text-center`}>
          <ScrollReveal>
            <SectionLabel>Why It Matters</SectionLabel>
            <p className="mt-6 text-base leading-relaxed text-[#A0A0A0] sm:text-lg">
              Real estate professionals lose their highest-value hours — the ones that should go toward closing
              deals — to prospecting, follow-up, marketing, and admin work that piles up in the background.
              ProAgent VA exists to take that weight off, systematically, so our clients can spend their time
              where it actually moves the needle: with clients and closings.
            </p>
            <p className="mt-8 text-lg font-medium text-white">
              Ready to see what a real growth partner looks like?
            </p>
            <div className="mt-6 flex justify-center">
              <MagneticButton href="/#contact" className={btnOrange}>
                Schedule a Discovery Call
              </MagneticButton>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </PageShell>
  );
}
