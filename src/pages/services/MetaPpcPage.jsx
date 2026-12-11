import { useEffect, useState } from "react";
import ServicePageLayout from "@/components/site/service-animation/ServicePageLayout";
import iconMetaPpc from "@/assets/icons/icon-meta-ppc.webp";

function MetaPpcOverlay() {
  const [reach, setReach] = useState(120);
  useEffect(() => {
    const t = setInterval(() => setReach((r) => r + 15), 1800);
    return () => clearInterval(t);
  }, []);

  return (
    <>
      {[0, 22, 44].map((size, i) => (
        <span
          key={size}
          className="animate-arc-pulse pointer-events-none absolute right-[-10px] top-1/2 -translate-y-1/2 rounded-r-full border-y-2 border-r-2 border-[#3B82F6]/70"
          style={{
            width: `${34 + size}px`,
            height: `${60 + size * 1.6}px`,
            animationDelay: `${i * 0.5}s`,
            animationDuration: "2.4s",
          }}
          aria-hidden
        />
      ))}
      <span
        className="absolute -bottom-2 -right-2 z-[2] rounded-full bg-[#FF6A00] px-2.5 py-1 text-[11px] font-bold text-[#0A0A0A] shadow-[0_0_16px_rgba(255,106,0,0.7)]"
        aria-live="polite"
      >
        {reach} reached
      </span>
    </>
  );
}

export default function MetaPpcPage() {
  return (
    <ServicePageLayout
      slug="meta-ppc-ads"
      metaTitle="Real Estate Meta & PPC Advertising Services | ProAgent VA"
      metaDescription="Targeted Meta and PPC ad management for U.S. real estate investors and agents. Qualified leads at a predictable cost, scaled with data, not guesswork."
      tag="Meta & PPC Ads"
      h1Lines={[[{ t: "Real Estate " }, { t: "Meta & PPC", o: true }], [{ t: "Advertising" }]]}
      intro="Turn paid traffic into measurable opportunities with targeted Meta and PPC campaigns, creative testing, optimization, and performance tracking."
      icon={iconMetaPpc}
      iconAlt="Meta & PPC Ads icon"
      glowColor="#FF6A00"
      overlay={<MetaPpcOverlay />}
      animationCaption="Loop: broadcast waves pulse outward · reach climbs continuously"
      whatsIncluded={[
        { title: "Campaign Strategy", body: "Built around your buy box, budget, and market — not a template" },
        { title: "Audience Targeting", body: "Precision targeting to reduce wasted spend" },
        { title: "Ad Creative", body: "Scroll-stopping creative built to convert, not just look good" },
        { title: "Launch & Optimization", body: "Continuous testing and refinement, not \"set and forget\"" },
        { title: "Performance Tracking", body: "Full visibility into cost per lead, cost per deal, and ROI" },
      ]}
      whyItWorks="Most paid campaigns fail from a lack of iteration, not a lack of budget. We treat every campaign as a living system — testing, tracking, and improving cost per qualified lead over time."
      closingLine="Qualified leads at a predictable cost — scaled with data, not guesswork."
      analytics={{
        titleLead: "Cost per lead varies by",
        titleHighlight: "channel and intent",
        subtitle: "Where you spend matters as much as how much — off-market intent keywords consistently beat broad seller-intent search.",
        stats: [
          { value: "$5–$50", label: "Meta/Facebook CPL (real estate niche $28–$65)", color: "blue" },
          { value: "$150–$400", label: "Google/PPC seller-intent keyword CPL", color: "orange" },
          { value: "$28–$65", label: "Off-market/investor-intent PPC keyword CPL", color: "blue" },
        ],
        chart: {
          labels: ["Off-Market/Investor-Intent PPC", "Seller-Intent PPC"],
          data: [45, 275],
          colors: ["#3B82F6", "#FF6A00"],
          indexAxis: "y",
          suffix: "",
        },
        sourceNote: "2026 real estate paid advertising industry benchmarks",
      }}
      relatedServices={[
        { slug: "lead-generation-cold-calling", title: "Lead Generation & Cold Calling" },
        { slug: "web-seo", title: "Web & SEO" },
        { slug: "data-management", title: "Data Management" },
        { slug: "automations", title: "Automations" },
        { slug: "admin-bookkeeping", title: "Admin & Bookkeeping" },
      ]}
    />
  );
}
