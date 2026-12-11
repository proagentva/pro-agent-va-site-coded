import ServicePageLayout from "@/components/site/service-animation/ServicePageLayout";
import iconDataManagement from "@/assets/icons/icon-data-management.webp";

function DataManagementOverlay() {
  return (
    <>
      <span
        className="spin-slow pointer-events-none absolute inset-[-14px] rounded-full border border-dashed border-[#FF6A00]/35"
        aria-hidden
      />
      <div className="absolute -right-3 bottom-2 flex flex-col gap-1.5" aria-hidden>
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className="animate-cell-flash h-1.5 w-7 rounded-full bg-[#3B82F6]"
            style={{ animationDelay: `${i * 0.6}s`, animationDuration: "2.4s" }}
          />
        ))}
      </div>
    </>
  );
}

export default function DataManagementPage() {
  return (
    <ServicePageLayout
      slug="data-management"
      metaTitle="Real Estate CRM & Data Management Services | ProAgent VA"
      metaDescription="Clean, accurate CRM and lead data for U.S. real estate businesses. We organize, deduplicate, and maintain the records that power every call, ad, and campaign."
      tag="Data Management"
      h1Lines={[[{ t: "Real Estate " }, { t: "CRM & Data", o: true }], [{ t: "Management" }]]}
      intro="Clean, accurate records that power every call, ad, and campaign. Bad data quietly breaks every other part of your business — we make sure yours doesn't."
      icon={iconDataManagement}
      iconAlt="Data Management icon"
      glowColor="#3B82F6"
      overlay={<DataManagementOverlay />}
      animationCaption="Loop: records sync continuously · fields validate one at a time"
      whatsIncluded={[
        { title: "CRM Organization", body: "Structured, consistent, and built for how your team actually works" },
        { title: "Data Entry", body: "Fast, accurate entry so nothing sits in a spreadsheet backlog" },
        { title: "Deduplication & Cleanup", body: "Remove duplicate records and dead leads clogging your pipeline" },
        { title: "Record Maintenance", body: "Ongoing upkeep, not just a one-time cleanup" },
        { title: "List Building", body: "Sourced and organized lead lists ready for outreach" },
      ]}
      whyItWorks="Every call, campaign, and automation is only as good as the data behind it. We keep that foundation clean so the rest of your systems actually perform."
      closingLine="Clean, accurate records that power every call, ad, and campaign."
      analytics={{
        titleLead: "Bad data is an",
        titleHighlight: "expensive problem",
        subtitle: "Poor CRM hygiene doesn't just look messy — it quietly drains revenue and rep hours across the business.",
        stats: [
          { value: "$12.9M/yr", label: "Average cost of poor data quality per organization (Gartner)", color: "orange" },
          { value: "44%", label: "Of companies lose over 10% of annual revenue to inaccurate CRM data", color: "blue" },
          { value: "550 hrs", label: "Lost per sales rep, per year, to poor data ($32,000/rep)", color: "orange" },
        ],
        chart: {
          labels: ["Revenue Lost — Low Estimate", "Revenue Lost — High Estimate"],
          data: [15, 25],
          colors: ["#3B82F6", "#FF6A00"],
          indexAxis: "y",
          suffix: "%",
        },
        sourceNote: "2026 CRM data quality industry research (Gartner, IBM, Salesmotion)",
      }}
      relatedServices={[
        { slug: "lead-generation-cold-calling", title: "Lead Generation & Cold Calling" },
        { slug: "automations", title: "Automations" },
        { slug: "meta-ppc-ads", title: "Meta & PPC Ads" },
        { slug: "web-seo", title: "Web & SEO" },
        { slug: "admin-bookkeeping", title: "Admin & Bookkeeping" },
      ]}
    />
  );
}
