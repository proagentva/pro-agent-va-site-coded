import ServicePageLayout from "@/components/site/service-animation/ServicePageLayout";
import iconAdminBookkeeping from "@/assets/icons/icon-admin-bookkeeping.webp";

function AdminBookkeepingOverlay() {
  return (
    <div className="absolute bottom-3 right-3 grid grid-cols-2 gap-1" aria-hidden>
      {[0, 1, 2, 3].map((i) => (
        <span
          key={i}
          className="animate-cell-flash h-3 w-5 rounded-[3px] bg-[#FF6A00]"
          style={{ animationDelay: `${i * 0.5}s`, animationDuration: "2s" }}
        />
      ))}
    </div>
  );
}

export default function AdminBookkeepingPage() {
  return (
    <ServicePageLayout
      slug="admin-bookkeeping"
      metaTitle="Real Estate Admin & Bookkeeping Support Services | ProAgent VA"
      metaDescription="Back-office admin and bookkeeping support for U.S. real estate investors and agents. Accurate data entry, organized books, and audit-ready reporting."
      tag="Admin & Bookkeeping"
      h1Lines={[[{ t: "Real Estate " }, { t: "Admin & Bookkeeping", o: true }], [{ t: "Support" }]]}
      intro="Keep the back office running clean — accurate data entry, organized bookkeeping, invoicing, and reporting that keeps your numbers audit-ready whenever you need them."
      icon={iconAdminBookkeeping}
      iconAlt="Admin & Bookkeeping icon"
      glowColor="#3B82F6"
      overlay={<AdminBookkeepingOverlay />}
      animationCaption="Loop: ledger cells highlight in sequence as records update"
      whatsIncluded={[
        { title: "Data Entry", body: "Accurate, timely entry across your business systems" },
        { title: "Bookkeeping", body: "Organized, up-to-date books — not a year-end scramble" },
        { title: "Invoicing", body: "Timely, accurate invoicing so cash flow doesn't stall" },
        { title: "Reconciliation", body: "Accounts matched and verified, month after month" },
        { title: "Reporting", body: "Clear reporting that tells you where your business actually stands" },
      ]}
      whyItWorks="Admin work doesn't close deals, but neglecting it quietly costs businesses money and time every single month. We keep the back office running so it's never the bottleneck."
      closingLine="Clean books, clear numbers — ready whenever you need them."
      analytics={{
        titleLead: "Admin work eats into your",
        titleHighlight: "highest-value hours",
        subtitle: "Time spent on back-office admin is time not spent closing — and it adds up fast.",
        stats: [
          { value: "30–40%", label: "Of a typical week spent on admin work instead of revenue-generating activity", color: "blue" },
          { value: "10+ hrs", label: "Wasted per week on avoidable administrative overhead", color: "orange" },
          { value: "5–12x", label: "Typical ROI on outsourcing admin and bookkeeping", color: "blue" },
        ],
        chart: {
          labels: ["Revenue-Generating Time", "Admin Time"],
          data: [20, 35],
          colors: ["#FF6A00", "#3B82F6"],
          indexAxis: "y",
          suffix: "%",
        },
        sourceNote: "2026 real estate back-office operations industry benchmarks",
      }}
      relatedServices={[
        { slug: "data-management", title: "Data Management" },
        { slug: "automations", title: "Automations" },
        { slug: "lead-generation-cold-calling", title: "Lead Generation & Cold Calling" },
        { slug: "web-seo", title: "Web & SEO" },
        { slug: "meta-ppc-ads", title: "Meta & PPC Ads" },
      ]}
    />
  );
}
