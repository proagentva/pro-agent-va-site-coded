import { Check } from "lucide-react";
import SectionLabel from "../SectionLabel";
import ScrollReveal from "../ScrollReveal";
import SplitReveal from "../SplitReveal";
import Logo from "../Logo";
import LogoMark from "../LogoMark";
import { wrap } from "../ui";

const tags = ["Cold Calling Specialists", "Data & CRM Managers", "Web & SEO Team", "Ads & Automation Team"];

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

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          <ScrollReveal>
            <div className="relative h-full overflow-hidden rounded-3xl bg-gradient-to-br from-[#FF6A00] to-[#FF8A3D] p-10 sm:p-12">
              <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
              <div className="relative">
                <div className="mb-8 inline-flex rounded-2xl bg-black p-2.5 ring-1 ring-white/10">
                  <LogoMark blend={false} className="h-12 w-12" />
                </div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/80">Founder &amp; CEO</p>
                <h3 className="mt-3 font-heading text-3xl font-bold text-white">Pro Agent VA Services</h3>
                <p className="mt-5 max-w-md text-base leading-relaxed text-white/90">
                  Leading a specialized team dedicated to helping US real estate professionals scale outreach,
                  marketing, and operations.
                </p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div className="flex h-full flex-col justify-center rounded-3xl border border-white/10 bg-[#121212] p-10 sm:p-12">
              <h3 className="font-heading text-2xl font-semibold text-white sm:text-3xl">
                A Dedicated Team, Not a Freelancer
              </h3>
              <p className="mt-5 text-base leading-relaxed text-[#A0A0A0]">
                Every client is supported by a coordinated team spanning cold calling, data management,
                marketing, and automation — with one point of contact managing it all.
              </p>
              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {tags.map((t) => (
                  <div key={t} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#FF6A00]/15 text-[#FF6A00]">
                      <Check className="h-3.5 w-3.5" strokeWidth={3} />
                    </span>
                    <span className="text-sm font-medium text-white">{t}</span>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>

        <div className="mt-12 flex justify-center">
          <Logo variant="stacked" />
        </div>
      </div>
    </section>
  );
}