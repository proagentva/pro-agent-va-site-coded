import { PlayCircle } from "lucide-react";
import PageShell from "@/components/site/PageShell";
import SectionLabel from "@/components/site/SectionLabel";
import ScrollReveal from "@/components/site/ScrollReveal";
import SplitReveal from "@/components/site/SplitReveal";
import MagneticButton from "@/components/site/MagneticButton";
import { wrap, btnOrange } from "@/components/site/ui";
import usePageMeta from "@/hooks/usePageMeta";

function ResultsTable({ headers, rows }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10">
      <table className="w-full border-collapse text-left">
        {headers && (
          <thead>
            <tr className="border-b border-white/10">
              <th className="px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#6b6b6b]">
                Metric
              </th>
              {headers.map((h) => (
                <th key={h} className="px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#6b6b6b]">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
        )}
        <tbody>
          {rows.map((r, i) => (
            <tr key={r.label} className={i % 2 === 0 ? "bg-white/[0.02]" : ""}>
              <td className="px-5 py-4 text-sm font-medium text-[#A0A0A0]">{r.label}</td>
              {r.values.map((v, vi) => (
                <td
                  key={vi}
                  className={`px-5 py-4 text-sm font-semibold ${vi === r.values.length - 1 ? "text-[#FF6A00]" : "text-white/70"}`}
                >
                  {v}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function CaseStudies() {
  usePageMeta({
    title: "Case Studies | Pro Agent VA Services",
    description:
      "Real results from real ProAgent VA clients — from bottlenecked lead flow to a structured pipeline engine, and a paid marketing engine that beat market benchmarks.",
    path: "/case-studies",
  });

  return (
    <PageShell>
      <section className="relative overflow-hidden pt-40 pb-20 sm:pt-48 sm:pb-28">
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(60% 50% at 50% 0%, rgba(255,106,0,0.14), transparent 70%)" }}
        />
        <div className={`${wrap} relative`}>
          <ScrollReveal>
            <SectionLabel>Case Studies</SectionLabel>
          </ScrollReveal>
          <SplitReveal
            as="h1"
            className="mt-6 max-w-3xl font-heading text-[clamp(2.25rem,6vw,4.5rem)] font-bold leading-[1.03] tracking-tight text-white"
            lines={[[{ t: "Real Results From" }], [{ t: "Real Clients", o: true }]]}
          />
        </div>
      </section>

      {/* Case Study 1 */}
      <section className="relative py-16 sm:py-24">
        <div className={`${wrap} max-w-4xl`}>
          <ScrollReveal>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#FF8A3D]">
              Real Estate Investment / Home Buying
            </p>
            <h2 className="mt-4 font-heading text-2xl font-bold text-white sm:text-4xl">
              Executive Pro Home Buyers: From Bottlenecked to Booming
            </h2>
            <p className="mt-2 text-sm text-[#6b6b6b]">Client: Ryan Byrd, Executive Pro Home Buyers</p>

            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              <div>
                <h3 className="font-heading text-lg font-semibold text-white">The Challenge</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#A0A0A0]">
                  Before ProAgent VA, Ryan and his partner were stuck in a constant operational bottleneck —
                  leads were coming in, but the systems to capture, qualify, and follow up on them fast enough
                  simply weren't there. Growth was being capped not by demand, but by capacity.
                </p>
              </div>
              <div>
                <h3 className="font-heading text-lg font-semibold text-white">The Solution</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#A0A0A0]">
                  ProAgent VA stepped in to run lead generation, follow-up, and response systems end-to-end —
                  turning a manual, inconsistent process into a structured, always-on pipeline engine.
                </p>
              </div>
            </div>

            <div className="mt-10">
              <h3 className="font-heading text-lg font-semibold text-white">The Results</h3>
              <div className="mt-4">
                <ResultsTable
                  headers={["Before", "After"]}
                  rows={[
                    { label: "Monthly Leads", values: ["~80/month", "300+/month"] },
                    { label: "Response Time", values: ["Delayed / inconsistent", "Within seconds"] },
                    { label: "Deals Closed", values: ["—", "13+ in one quarter"] },
                  ]}
                />
              </div>
            </div>

            <figure className="mt-10 rounded-2xl border-l-2 border-[#FF6A00] bg-white/[0.03] p-6">
              <blockquote className="font-heading text-lg font-medium leading-snug text-white sm:text-xl">
                "Before ProAgent VA, me and my partner were in a constant bottleneck. It's much easier now.
                Shout out to Saif and ProAgent VA."
              </blockquote>
              <figcaption className="mt-3 text-sm text-[#A0A0A0]">— Ryan Byrd, Executive Pro Home Buyers</figcaption>
            </figure>

            <a
              href="https://youtube.com/shorts/RoUD_lPQTaY"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#FF8A3D] hover:underline"
            >
              <PlayCircle className="h-4 w-4" /> Watch the video testimonial
            </a>
          </ScrollReveal>
        </div>
      </section>

      {/* Case Study 2 */}
      <section className="relative border-t border-white/10 py-16 sm:py-24">
        <div className={`${wrap} max-w-4xl`}>
          <ScrollReveal>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#FF8A3D]">
              Real Estate Wholesaling
            </p>
            <h2 className="mt-4 font-heading text-2xl font-bold text-white sm:text-4xl">
              $20K Ad Spend → $150K in Commissions: A Real Estate Wholesaling Case Study
            </h2>
            <p className="mt-2 text-sm text-[#6b6b6b]">Client: Confidential — U.S. Real Estate Wholesaling Client</p>

            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              <div>
                <h3 className="font-heading text-lg font-semibold text-white">The Challenge</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#A0A0A0]">
                  The client was spending on paid marketing but had no clear read on whether their cost per
                  lead was actually competitive — a common blind spot in an industry where lead costs can swing
                  5-10x depending on channel and targeting.
                </p>
              </div>
              <div>
                <h3 className="font-heading text-lg font-semibold text-white">The Solution</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#A0A0A0]">
                  ProAgent VA built and managed a $20,000/quarter paid marketing engine, combining channel
                  strategy, targeting, and qualification systems to drive down cost per qualified lead without
                  sacrificing lead quality.
                </p>
              </div>
            </div>

            <div className="mt-10">
              <h3 className="font-heading text-lg font-semibold text-white">The Results</h3>
              <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {[
                  { label: "Marketing Spend", value: "$20,000" },
                  { label: "Commissions Generated", value: "$150,000+" },
                  { label: "Cost Per Qualified Lead", value: "$15–$25" },
                  { label: "Return", value: "7.5x" },
                ].map((s) => (
                  <div key={s.label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-center">
                    <p className="font-heading text-xl font-bold text-[#FF6A00] sm:text-2xl">{s.value}</p>
                    <p className="mt-1 text-[11px] uppercase leading-snug tracking-[0.08em] text-[#A0A0A0]">
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-10">
              <h3 className="font-heading text-lg font-semibold text-white">How That Compares to Market Benchmarks</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#A0A0A0]">
                Real estate lead costs vary widely by channel and keyword intent. Based on current 2026
                industry benchmarks:
              </p>
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#A0A0A0]">
                <li>
                  <span className="font-semibold text-white">Meta/Facebook leads</span> typically run{" "}
                  <span className="text-[#FF8A3D]">$5–$50</span> per lead, with more targeted, competitive real
                  estate campaigns often landing in the $28–$65 range.
                </li>
                <li>
                  <span className="font-semibold text-white">Google/PPC leads</span> vary sharply by keyword
                  type — broad seller-intent keywords run <span className="text-[#FF8A3D]">$150–$400</span> per
                  lead, while more specific off-market/investor-intent keywords (e.g., "we buy houses cash")
                  tend to run $28–$65.
                </li>
              </ul>
              <p className="mt-4 text-sm leading-relaxed text-[#A0A0A0]">
                At <span className="font-semibold text-white">$15–$25 per qualified lead</span>, this campaign
                landed meaningfully below typical benchmarks across both channels — a result of tight
                targeting, qualification systems, and ongoing optimization rather than any single "cheap"
                channel.
              </p>
              <p className="mt-3 text-xs italic text-[#6b6b6b]">
                Benchmarks compiled from 2026 real estate marketing industry reports; actual costs vary by
                market, competition, and campaign type.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="relative border-t border-white/10 py-16 text-center sm:py-24">
        <div className={`${wrap} max-w-2xl`}>
          <ScrollReveal>
            <p className="text-sm text-[#6b6b6b]">More case studies coming soon as additional client results are documented.</p>
            <div className="mt-8 flex justify-center">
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
