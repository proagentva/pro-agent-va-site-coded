import { ArrowRight, CheckCircle2 } from "lucide-react";
import PageShell from "../PageShell";
import SectionLabel from "../SectionLabel";
import ScrollReveal from "../ScrollReveal";
import SplitReveal from "../SplitReveal";
import MagneticButton from "../MagneticButton";
import { wrap, btnOrange } from "../ui";
import usePageMeta from "@/hooks/usePageMeta";
import ServiceAnimationStage from "./ServiceAnimationStage";
import MarketAnalyticsSection from "./MarketAnalyticsSection";

export default function ServicePageLayout({
  slug,
  metaTitle,
  metaDescription,
  tag,
  h1Lines,
  intro,
  icon,
  iconAlt,
  glowColor,
  overlay,
  animationCaption,
  customAnimation,
  whatsIncluded,
  whyItWorks,
  closingLine,
  analytics,
  relatedServices,
}) {
  usePageMeta({ title: metaTitle, description: metaDescription, path: `/services/${slug}` });

  return (
    <PageShell>
      <section className="relative overflow-hidden pt-40 pb-16 sm:pt-48 sm:pb-24">
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: `radial-gradient(60% 50% at 50% 0%, ${glowColor}22, transparent 70%)` }}
        />
        <div className={`${wrap} relative grid gap-12 lg:grid-cols-2 lg:items-center`}>
          <ScrollReveal>
            <SectionLabel>{tag}</SectionLabel>
            <SplitReveal
              as="h1"
              className="mt-6 font-heading text-[clamp(2rem,5.5vw,3.5rem)] font-bold leading-[1.05] tracking-tight text-white"
              lines={h1Lines}
            />
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#A0A0A0] sm:text-lg">{intro}</p>
            <div className="mt-8">
              <MagneticButton href="/#contact" className={btnOrange}>
                Schedule a Discovery Call
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.15}>
            {customAnimation || (
              <ServiceAnimationStage icon={icon} alt={iconAlt} glow={glowColor} overlay={overlay} caption={animationCaption} />
            )}
          </ScrollReveal>
        </div>
      </section>

      <section className="relative border-t border-white/10 py-16 sm:py-24">
        <div className={`${wrap} max-w-3xl`}>
          <ScrollReveal>
            <SectionLabel>What's Included</SectionLabel>
            <div className="mt-8 space-y-4">
              {whatsIncluded.map((item) => (
                <div key={item.title} className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#FF6A00]" strokeWidth={1.75} />
                  <div>
                    <p className="font-heading text-base font-semibold text-white">{item.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-[#A0A0A0]">{item.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div className="mt-12">
              <h3 className="font-heading text-lg font-semibold text-white">Why It Works</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#A0A0A0] sm:text-base">{whyItWorks}</p>
              <p className="mt-6 font-heading text-xl font-semibold leading-snug text-white sm:text-2xl">
                {closingLine}
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <MarketAnalyticsSection {...analytics} />

      <section className="relative border-t border-white/10 py-16 sm:py-24">
        <div className={wrap}>
          <ScrollReveal>
            <SectionLabel>Related Services</SectionLabel>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {relatedServices.map((s) => (
                <a
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  data-cursor
                  className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-[#FF6A00]/40"
                >
                  <span className="text-sm font-semibold text-white">{s.title}</span>
                  <ArrowRight className="h-4 w-4 text-[#FF6A00] transition-transform group-hover:translate-x-1" />
                </a>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="relative border-t border-white/10 py-16 text-center sm:py-24">
        <div className={`${wrap} max-w-xl`}>
          <ScrollReveal>
            <p className="font-heading text-2xl font-bold text-white sm:text-3xl">Ready to get started?</p>
            <div className="mt-6 flex justify-center">
              <MagneticButton href="/#contact" className={btnOrange}>
                Schedule a Discovery Call
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </PageShell>
  );
}
