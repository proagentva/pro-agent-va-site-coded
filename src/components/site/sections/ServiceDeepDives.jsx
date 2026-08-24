import { Phone, Database, Globe, Megaphone, Bot, Calculator, ArrowRight } from "lucide-react";
import GlowCard from "../GlowCard";
import { wrap } from "../ui";

/**
 * Service data — exact names, descriptions, and capabilities per spec.
 */
const services = [
  {
    num: "01",
    slug: "lead-generation-cold-calling",
    icon: Phone,
    tag: "Lead Generation",
    title: "Lead Generation & Cold Calling",
    description:
      "Turn targeted data into real conversations. Our team handles prospecting, cold calling, lead qualification, appointment setting, and outbound execution built around your market.",
    steps: ["Prospecting", "Cold Calling", "Lead Qualification", "Appointment Setting", "Pipeline Entry"],
    result: "More conversations. More appointments. A pipeline that never goes cold.",
  },
  {
    num: "02",
    slug: "data-management",
    icon: Database,
    tag: "Data Management",
    title: "Data Management",
    description:
      "Build a cleaner, more accurate data foundation with list building, data management, skip tracing, cleaning, organization, and CRM support.",
    steps: ["Property Data", "List Building", "Skip Tracing", "Data Cleaning", "CRM Records"],
    result: "Clean, accurate records that power every call, ad, and campaign.",
  },
  {
    num: "03",
    slug: "web-seo",
    icon: Globe,
    tag: "Web & SEO",
    title: "Web & SEO",
    description:
      "Build a stronger digital presence with modern websites, search optimization, conversion-focused experiences, and long-term organic visibility.",
    steps: ["Concept", "Website Build", "Search Optimization", "Traffic Growth", "Inbound Leads"],
    result: "A site that ranks — and turns searchers into leads on autopilot.",
  },
  {
    num: "04",
    slug: "meta-ppc-ads",
    icon: Megaphone,
    tag: "Meta & PPC Ads",
    title: "Meta & PPC Ads",
    description:
      "Turn paid traffic into measurable opportunities with targeted Meta and PPC campaigns, creative testing, optimization, and performance tracking.",
    steps: ["Campaign Strategy", "Audience Targeting", "Ad Creative", "Launch", "Optimization"],
    result: "Qualified leads at a predictable cost — scaled with data, not guesswork.",
  },
  {
    num: "05",
    slug: "automations",
    icon: Bot,
    tag: "Automations",
    title: "Automations",
    description:
      "Connect your systems and remove repetitive work with CRM workflows, AI-powered follow-up, lead routing, notifications, task automation, and intelligent processes.",
    steps: ["Lead In", "AI Recognition", "Workflow Trigger", "Auto Follow-Up", "CRM Update"],
    result: "Leads nurtured, follow-ups sent, and tasks completed — automatically.",
  },
  {
    num: "06",
    slug: "admin-bookkeeping",
    icon: Calculator,
    tag: "Admin & Bookkeeping",
    title: "Admin & Bookkeeping",
    description:
      "Keep the back office running clean — accurate data entry, organized bookkeeping, invoicing, and reporting that keeps your numbers audit-ready whenever you need them.",
    steps: ["Data Entry", "Bookkeeping", "Invoicing", "Reconciliation", "Reporting"],
    result: "Clean books, clear numbers — ready whenever you need them.",
  },
];

export default function ServiceDeepDives() {
  return (
    <section id="service-deep-dives" className="relative bg-black pb-28 pt-4 sm:pb-36 sm:pt-6">
      <div className={wrap}>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <GlowCard key={s.num} icon={s.icon} delay={i * 0.1} className="flex h-full flex-col">
              <span className="mt-1 block text-xs font-semibold uppercase tracking-[0.25em] text-[#FF6A00]/70">
                {s.num} · {s.tag}
              </span>
              <h3 className="mt-3 font-heading text-lg font-semibold text-white">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A0A0A0]">{s.description}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {s.steps.map((step) => (
                  <li
                    key={step}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-white/60"
                  >
                    {step}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm font-medium text-white/80">{s.result}</p>
              <a
                href={`/services/${s.slug}`}
                data-cursor
                className="group/link mt-5 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-[#FF8A3D] transition-colors hover:text-[#FF6A00]"
              >
                Learn more
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-1" />
              </a>
            </GlowCard>
          ))}
        </div>
      </div>
    </section>
  );
}
