import ServicePageLayout from "@/components/site/service-animation/ServicePageLayout";
import iconWebSeo from "@/assets/icons/icon-web-seo.webp";

function WebSeoOverlay() {
  return (
    <span
      className="scan-line pointer-events-none absolute left-0 right-0 h-[2px] rounded-full"
      style={{ background: "#FF6A00", boxShadow: "0 0 12px 2px rgba(255,106,0,0.8)" }}
      aria-hidden
    />
  );
}

export default function WebSeoPage() {
  return (
    <ServicePageLayout
      slug="web-seo"
      metaTitle="Real Estate Website Design & SEO Services | ProAgent VA"
      metaDescription="Websites and SEO built for U.S. real estate investors and agents. We build sites that rank, load fast, and turn searchers into inbound leads on autopilot."
      tag="Web & SEO"
      h1Lines={[[{ t: "Real Estate " }, { t: "Web Design", o: true }], [{ t: "& SEO" }]]}
      intro="A site that ranks — and turns searchers into leads on autopilot. Your website should work as hard as your cold callers do."
      icon={iconWebSeo}
      iconAlt="Web & SEO icon"
      glowColor="#FF6A00"
      overlay={<WebSeoOverlay />}
      animationCaption="Loop: continuous scan across the search surface"
      whatsIncluded={[
        { title: "Website Design & Development", body: "Fast, modern, mobile-first sites built to convert" },
        { title: "On-Page SEO", body: "Technical and content optimization built around real estate search intent" },
        { title: "Local SEO", body: "Rank where your actual market is searching" },
        { title: "Inbound Lead Capture", body: "Forms and funnels designed to convert visitors, not just inform them" },
        { title: "Ongoing Optimization", body: "SEO is never \"done\" — we keep tuning as rankings shift" },
      ]}
      whyItWorks="Paid leads stop the moment you stop paying. A well-built, well-optimized site keeps generating inbound leads long after the work is done."
      closingLine="A site that ranks — and turns searchers into leads on autopilot."
      analytics={{
        titleLead: "SEO leads close at",
        titleHighlight: "8.5x the rate",
        subtitle: "Organic search isn't just cheaper than outbound — it converts dramatically better once it ranks.",
        stats: [
          { value: "1,389%", label: "ROI for real estate SEO — the highest of any industry measured", color: "orange" },
          { value: "8.5x", label: "Higher close rate for SEO leads vs. outbound leads", color: "blue" },
          { value: "53.3%", label: "Of all website traffic driven by organic search", color: "orange" },
        ],
        chart: {
          labels: ["Outbound Leads", "SEO Leads"],
          data: [1.7, 14.6],
          colors: ["#3B82F6", "#FF6A00"],
          indexAxis: "y",
          suffix: "%",
        },
        sourceNote: "2026 SEO ROI industry benchmarks (First Page Sage, SeoProfy, HubSpot)",
      }}
      relatedServices={[
        { slug: "lead-generation-cold-calling", title: "Lead Generation & Cold Calling" },
        { slug: "meta-ppc-ads", title: "Meta & PPC Ads" },
        { slug: "data-management", title: "Data Management" },
        { slug: "automations", title: "Automations" },
        { slug: "admin-bookkeeping", title: "Admin & Bookkeeping" },
      ]}
    />
  );
}
