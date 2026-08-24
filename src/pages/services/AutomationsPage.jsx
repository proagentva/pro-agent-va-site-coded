import ServicePageLayout from "@/components/site/service-animation/ServicePageLayout";
import AutomationsAnimation from "@/components/site/service-animation/AutomationsAnimation";

export default function AutomationsPage() {
  return (
    <ServicePageLayout
      slug="automations"
      metaTitle="Real Estate AI Automation & CRM Workflow Services | ProAgent VA"
      metaDescription="AI-powered automation for U.S. real estate businesses. Connect your systems and remove repetitive work with CRM workflows, automated follow-up, and intelligent lead routing."
      tag="Automations"
      h1Lines={[[{ t: "Real Estate " }, { t: "AI Automation", o: true }]]}
      intro="Connect your systems and remove repetitive work with CRM workflows, AI-powered follow-up, lead routing, notifications, task automation, and intelligent processes."
      customAnimation={
        <AutomationsAnimation caption="Loop: gear rotates continuously · circuit nodes pulse in sequence · gentle zoom in/out" />
      }
      whatsIncluded={[
        { title: "Lead Routing", body: "New leads automatically reach the right person, instantly" },
        { title: "AI-Powered Recognition", body: "Smart categorization and prioritization of incoming leads" },
        { title: "Workflow Triggers", body: "Automated actions the moment a lead status changes" },
        { title: "Auto Follow-Up", body: "Leads nurtured automatically, even when your team is offline" },
        { title: "CRM Updates", body: "Systems stay in sync without manual data entry" },
      ]}
      whyItWorks="The gap between a good lead and a closed deal is usually speed and consistency — two things automation does better than any human can, every single time."
      closingLine="Leads nurtured, follow-ups sent, and tasks completed — automatically."
      analytics={{
        titleLead: "Speed is the",
        titleHighlight: "real advantage",
        subtitle: "The businesses that respond fastest win the deal — automation is what makes that possible at scale.",
        stats: [
          { value: "78%", label: "Of buyers work with the first agent who responds", color: "orange" },
          { value: "21x", label: "More likely to qualify a lead within 5 min vs. 30 min", color: "blue" },
          { value: "391%", label: "Conversion boost from responding within 1 minute", color: "orange" },
        ],
        chart: {
          labels: ["30-min response", "5-min response"],
          data: [1, 21],
          colors: ["#3B82F6", "#FF6A00"],
          indexAxis: "y",
          suffix: "x",
        },
        sourceNote: "2026 real estate speed-to-lead industry research (NAR, Inman, MIT/InsideSales.com)",
      }}
      relatedServices={[
        { slug: "lead-generation-cold-calling", title: "Lead Generation & Cold Calling" },
        { slug: "data-management", title: "Data Management" },
        { slug: "meta-ppc-ads", title: "Meta & PPC Ads" },
        { slug: "web-seo", title: "Web & SEO" },
        { slug: "admin-bookkeeping", title: "Admin & Bookkeeping" },
      ]}
    />
  );
}
