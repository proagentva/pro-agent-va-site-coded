import { useEffect, useState } from "react";
import ServicePageLayout from "@/components/site/service-animation/ServicePageLayout";
import iconLeadGen from "@/assets/icons/icon-lead-gen.webp";

function LeadGenOverlay() {
  const [count, setCount] = useState(1);
  useEffect(() => {
    const t = setInterval(() => setCount((c) => c + 1), 2333);
    return () => clearInterval(t);
  }, []);

  return (
    <>
      {[0, 1.17, 2.33].map((delay) => (
        <span
          key={delay}
          className="pointer-events-none absolute inset-0 rounded-full border-2 border-[#3B82F6]/70"
          style={{ animation: "ring-ping 3.5s ease-out infinite", animationDelay: `${delay}s` }}
        />
      ))}
      <span
        className="absolute -bottom-2 -right-2 z-[2] rounded-full bg-emerald-500 px-2.5 py-1 text-[11px] font-bold text-[#0A0A0A] shadow-[0_0_16px_rgba(16,185,129,0.7)]"
        aria-live="polite"
      >
        +{count} lead
      </span>
    </>
  );
}

export default function LeadGenerationPage() {
  return (
    <ServicePageLayout
      slug="lead-generation-cold-calling"
      metaTitle="Real Estate Cold Calling & Lead Generation Services | ProAgent VA"
      metaDescription="Done-for-you cold calling and lead generation for U.S. real estate investors and agents. Turn targeted data into real conversations, appointments, and a pipeline that never goes cold."
      tag="Lead Generation & Cold Calling"
      h1Lines={[[{ t: "Real Estate " }, { t: "Lead Generation", o: true }], [{ t: "& Cold Calling" }]]}
      intro="Turn targeted data into real conversations. Our team handles prospecting, cold calling, lead qualification, appointment setting, and outbound execution — built around your market, not a generic script."
      icon={iconLeadGen}
      iconAlt="Lead Generation & Cold Calling icon"
      glowColor="#FF6A00"
      overlay={<LeadGenOverlay />}
      animationCaption="Loop: outbound calls ping out continuously · qualified leads tally up"
      whatsIncluded={[
        { title: "Prospecting", body: "Targeted outreach built around your buy box or service area" },
        { title: "Cold Calling", body: "Trained callers running proven scripts, refined by real estate experience" },
        { title: "Lead Qualification", body: "Every lead scored and filtered before it reaches your calendar" },
        { title: "Appointment Setting", body: "Booked directly into your calendar — no back-and-forth" },
        { title: "Pipeline Entry", body: "Every conversation logged into your CRM, ready for follow-up" },
      ]}
      whyItWorks="Most in-house teams treat cold calling as a side task, squeezed between other responsibilities. We treat it as the core function it is — a dedicated team, running a repeatable process, every single day."
      closingLine="More conversations. More appointments. A pipeline that never goes cold."
      analytics={{
        titleLead: "Speed and channel decide your",
        titleHighlight: "cost per lead",
        subtitle: "Where you generate leads changes the math dramatically — intent-driven channels cost less than broad seller-intent search.",
        stats: [
          { value: "$5–$50", label: "Meta/Facebook cost per lead (real estate niche $28–$65)", color: "orange" },
          { value: "$150–$400", label: "Google/PPC seller-intent keyword cost per lead", color: "blue" },
          { value: "$28–$65", label: "Off-market / investor-intent PPC keywords (e.g. \"we buy houses cash\")", color: "orange" },
        ],
        chart: {
          labels: ["Meta/Facebook", "Off-Market PPC", "Seller-Intent PPC"],
          data: [40, 45, 275],
          colors: ["#3B82F6", "#FF8A3D", "#FF6A00"],
          indexAxis: "y",
          suffix: "",
        },
        sourceNote: "2026 real estate lead generation industry benchmarks",
      }}
      relatedServices={[
        { slug: "data-management", title: "Data Management" },
        { slug: "meta-ppc-ads", title: "Meta & PPC Ads" },
        { slug: "web-seo", title: "Web & SEO" },
        { slug: "automations", title: "Automations" },
        { slug: "admin-bookkeeping", title: "Admin & Bookkeeping" },
      ]}
    />
  );
}
