import { useMemo, useState } from "react";
import { Check, X, ArrowRight } from "lucide-react";
import PageShell from "@/components/site/PageShell";
import SectionLabel from "@/components/site/SectionLabel";
import ScrollReveal from "@/components/site/ScrollReveal";
import SplitReveal from "@/components/site/SplitReveal";
import MagneticButton from "@/components/site/MagneticButton";
import { wrap, btnOrange } from "@/components/site/ui";
import usePageMeta from "@/hooks/usePageMeta";

const RATE = { cold: 5, admin: 5, manager: 8.5 };
const HRS = { 20: (20 * 52) / 12, 40: (40 * 52) / 12 };
const FLAT = { social: 400, perfMkt: 400, seo: 400, bookkeeping: 200 };
const TABLE_RATES = {
  cold: { mkt: 12, full: 8, cur: 5 },
  admin: { mkt: 10, full: 7, cur: 5 },
  mgr: { mkt: 15, full: 12, cur: 8.5 },
};

const cost = (role, hr) => RATE[role] * HRS[hr];
const money = (n) => `$${Math.round(n).toLocaleString()}`;

function HrToggle({ value, onChange, disabled, accent = "orange" }) {
  return (
    <span className={`inline-flex rounded-full bg-white/[0.06] p-0.5 text-[10px] ${disabled ? "opacity-30" : ""}`}>
      {[20, 40].map((h) => (
        <button
          key={h}
          type="button"
          disabled={disabled}
          onClick={() => onChange(h)}
          className={`rounded-full px-2.5 py-1 font-bold transition-colors ${
            value === h
              ? accent === "blue"
                ? "bg-[#3B82F6] text-white"
                : "bg-[#FF6A00] text-[#0A0A0A]"
              : "text-[#888]"
          } ${disabled ? "cursor-not-allowed" : "cursor-pointer"}`}
        >
          {h}h
        </button>
      ))}
    </span>
  );
}

function Switch({ on, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className={`relative h-[17px] w-[30px] shrink-0 rounded-full transition-colors ${on ? "bg-[#FF6A00]" : "bg-white/[0.12]"}`}
    >
      <span
        className={`absolute top-[2px] h-[13px] w-[13px] rounded-full bg-white transition-all ${on ? "left-[15px]" : "left-[2px]"}`}
      />
    </button>
  );
}

function TierCard({ badge, name, tagline, price, priceColor = "white", savings, children, cta, ctaVariant = "outline", highlight }) {
  return (
    <div
      className={`relative flex h-full flex-col rounded-[18px] border p-6 sm:p-7 ${
        highlight === "orange"
          ? "border-[#FF6A00] bg-[#FF6A00]/5 shadow-[0_0_40px_rgba(255,106,0,0.15)]"
          : highlight === "blue"
            ? "border-[#3B82F6] bg-[#3B82F6]/5 shadow-[0_0_40px_rgba(59,130,246,0.12)]"
            : "border-white/10 bg-white/[0.03]"
      }`}
    >
      {badge && (
        <span
          className={`absolute -top-[13px] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-wide ${
            highlight === "blue" ? "bg-gradient-to-r from-[#3B82F6] to-[#6ba3f5] text-white" : "bg-gradient-to-r from-[#FF6A00] to-[#FF8A3D] text-[#0A0A0A]"
          }`}
        >
          {badge}
        </span>
      )}
      <p className="font-heading text-xl font-extrabold text-white">{name}</p>
      <p className="mt-1.5 min-h-[42px] text-[12.5px] leading-relaxed text-[#888]">{tagline}</p>
      <div className="mt-2">
        <span
          className="font-heading text-3xl font-black"
          style={{ color: priceColor === "orange" ? "#FF6A00" : priceColor === "blue" ? "#3B82F6" : "#fff" }}
        >
          {price}
        </span>
        {price !== "Custom" && <span className="ml-1 text-[13px] font-medium text-[#888]">/mo</span>}
      </div>
      <p className="mb-5 mt-1 min-h-[15px] text-xs font-bold text-[#6ba3f5]">{savings || " "}</p>
      <ul className="mb-6 flex-1 space-y-0">{children}</ul>
      <MagneticButton
        href="/#contact"
        className={
          ctaVariant === "solid"
            ? `${btnOrange} w-full justify-center`
            : ctaVariant === "blue"
              ? "w-full justify-center rounded-full bg-gradient-to-r from-[#3B82F6] to-[#6ba3f5] px-5 py-3 text-[13px] font-semibold text-white"
              : "w-full justify-center rounded-full border border-white/20 px-5 py-3 text-[13px] font-semibold text-white"
        }
      >
        {cta}
      </MagneticButton>
    </div>
  );
}

function LineItem({ label, off, children }) {
  return (
    <li className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.05] py-2.5">
      <span className={`flex items-center gap-1.5 text-[13px] ${off ? "text-[#555]" : "text-[#ddd]"}`}>{label}</span>
      {children}
    </li>
  );
}

export default function PricingPage() {
  usePageMeta({
    title: "Pricing | Pro Agent VA Services",
    description:
      "Transparent, tiered pricing for real estate cold calling, data management, marketing, automation, and admin support. Toggle hours, see your rate instantly.",
    path: "/pricing",
  });

  const [starter, setStarter] = useState({ cold: { on: true, hr: 20 }, admin: { on: false, hr: 20 } });
  const [growth, setGrowth] = useState({ cold: { hr: 20 }, admin: { hr: 20 } });
  const [scale, setScale] = useState({ cold: { hr: 20 }, admin: { hr: 20 } });
  const [elite, setElite] = useState({ cold: { hr: 20 }, admin: { hr: 20 }, manager: { hr: 20 } });
  const [rowHrs, setRowHrs] = useState({ cold: 20, admin: 20, mgr: 20 });

  const starterCalc = useMemo(() => {
    let total = 0;
    if (starter.cold.on) total += cost("cold", starter.cold.hr);
    if (starter.admin.on) total += cost("admin", starter.admin.hr);
    let savings = null;
    if (starter.cold.on && starter.admin.on) {
      const disc = total * 0.05;
      total -= disc;
      savings = `Save ${money(disc)}/mo bundling both`;
    }
    return { total, savings };
  }, [starter]);

  const growthCalc = useMemo(() => {
    const core = cost("cold", growth.cold.hr) + cost("admin", growth.admin.hr) + FLAT.social;
    const disc = core * 0.1;
    return { total: core - disc, savings: `Save ${money(disc)}/mo + $300 free` };
  }, [growth]);

  const scaleCalc = useMemo(() => {
    const core =
      cost("cold", scale.cold.hr) + cost("admin", scale.admin.hr) + FLAT.social + FLAT.perfMkt + FLAT.seo + FLAT.bookkeeping;
    const disc = core * 0.15;
    return { total: core - disc, savings: `Save ${money(disc)}/mo + $300 free` };
  }, [scale]);

  const eliteCalc = useMemo(() => {
    const core =
      cost("cold", elite.cold.hr) +
      cost("admin", elite.admin.hr) +
      cost("manager", elite.manager.hr) +
      FLAT.social +
      FLAT.perfMkt +
      FLAT.seo +
      FLAT.bookkeeping;
    const disc = core * 0.18;
    return { total: core - disc, savings: `Save ${money(disc)}/mo + $300 free` };
  }, [elite]);

  const setRowHr = (role, hrs) => setRowHrs((r) => ({ ...r, [role]: hrs }));

  return (
    <PageShell>
      <section className="relative overflow-hidden pt-40 pb-16 sm:pt-48 sm:pb-20">
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(65% 55% at 50% 0%, rgba(255,106,0,0.14), transparent 70%)" }}
        />
        <div className={`${wrap} relative text-center`}>
          <ScrollReveal>
            <SectionLabel>Pricing</SectionLabel>
            <SplitReveal
              as="h1"
              className="mx-auto mt-6 max-w-2xl font-heading text-[clamp(2.25rem,6vw,4.25rem)] font-bold leading-[1.05] tracking-tight text-white"
              lines={[[{ t: "Pick Your " }, { t: "Growth Engine", o: true }]]}
            />
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#A0A0A0] sm:text-lg">
              Toggle each hourly service to 20 or 40 hrs/wk — prices update instantly per service, not the
              whole page.
            </p>

            <div className="mx-auto mt-8 max-w-xl rounded-2xl border border-[#FF6A00]/30 bg-[#FF6A00]/[0.06] px-6 py-4 text-sm leading-relaxed text-[#e0c4a8]">
              <span className="font-semibold text-[#FF8A3D]">
                These rates reflect a current, limited promotion — not our standard pricing.
              </span>{" "}
              We're selective about who we take on, so every client gets senior-level attention, not a generic
              package.
            </div>

            <div className="mx-auto mt-4 max-w-xl rounded-2xl border border-[#3B82F6]/30 bg-[#3B82F6]/[0.05] px-6 py-3.5 text-[13px] leading-relaxed text-[#b8c9e8]">
              <span className="font-semibold text-[#6ba3f5]">Billing:</span> weekly or monthly, per what's
              finalized in your contract. Prefer quarterly? Get an additional discount —{" "}
              <a href="/#contact" data-cursor className="text-[#FF8A3D] underline">
                Contact Sales
              </a>
              .
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="relative pb-24 sm:pb-32">
        <div className={`${wrap} grid gap-5 lg:grid-cols-5`}>
          <ScrollReveal>
            <TierCard
              name="Starter"
              tagline="Your first hire. Turn on Cold Calling, Admin, or both."
              price={money(starterCalc.total)}
              savings={starterCalc.savings}
              cta="Get Started"
            >
              <LineItem label="Cold Calling" off={!starter.cold.on}>
                <div className="flex items-center gap-2">
                  <Switch on={starter.cold.on} onClick={() => setStarter((s) => ({ ...s, cold: { ...s.cold, on: !s.cold.on } }))} />
                  <HrToggle
                    value={starter.cold.hr}
                    disabled={!starter.cold.on}
                    onChange={(hr) => setStarter((s) => ({ ...s, cold: { ...s.cold, hr } }))}
                  />
                </div>
              </LineItem>
              <LineItem label="Admin & Data" off={!starter.admin.on}>
                <div className="flex items-center gap-2">
                  <Switch on={starter.admin.on} onClick={() => setStarter((s) => ({ ...s, admin: { ...s.admin, on: !s.admin.on } }))} />
                  <HrToggle
                    value={starter.admin.hr}
                    disabled={!starter.admin.on}
                    onChange={(hr) => setStarter((s) => ({ ...s, admin: { ...s.admin, hr } }))}
                  />
                </div>
              </LineItem>
            </TierCard>
          </ScrollReveal>

          <ScrollReveal delay={0.05}>
            <TierCard
              name="Growth"
              tagline="Outreach, data, and presence — working together."
              price={money(growthCalc.total)}
              savings={growthCalc.savings}
              cta="Choose Growth"
            >
              <LineItem label="Cold Calling">
                <HrToggle value={growth.cold.hr} onChange={(hr) => setGrowth((s) => ({ ...s, cold: { hr } }))} />
              </LineItem>
              <LineItem label="Admin & Data">
                <HrToggle value={growth.admin.hr} onChange={(hr) => setGrowth((s) => ({ ...s, admin: { hr } }))} />
              </LineItem>
              <LineItem label="Social Media Handling" />
              <LineItem label="Automation Setup + Maintenance">
                <span className="rounded bg-[#3B82F6]/15 px-1.5 py-0.5 text-[10px] font-bold text-[#6ba3f5]">FREE</span>
              </LineItem>
            </TierCard>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <TierCard
              badge="Most Popular"
              name="Scale"
              tagline="Every core function running as one engine — the complete growth stack."
              price={money(scaleCalc.total)}
              priceColor="orange"
              savings={scaleCalc.savings}
              cta="Choose Scale"
              ctaVariant="solid"
              highlight="orange"
            >
              <LineItem label="Cold Calling">
                <HrToggle value={scale.cold.hr} onChange={(hr) => setScale((s) => ({ ...s, cold: { hr } }))} />
              </LineItem>
              <LineItem label="Admin & Data">
                <HrToggle value={scale.admin.hr} onChange={(hr) => setScale((s) => ({ ...s, admin: { hr } }))} />
              </LineItem>
              <LineItem label="Social Media Handling" />
              <LineItem label="Performance Marketing" />
              <LineItem label="SEO & Web Maintenance" />
              <LineItem label="Bookkeeping" />
              <LineItem label="Automation + Site Maintenance">
                <span className="rounded bg-[#3B82F6]/15 px-1.5 py-0.5 text-[10px] font-bold text-[#6ba3f5]">FREE</span>
              </LineItem>
            </TierCard>
          </ScrollReveal>

          <ScrollReveal delay={0.15}>
            <TierCard
              badge="Best for Scaling Teams"
              name="Elite"
              tagline="Everything in Scale, plus a dedicated Manager running your entire operation — including staff outside ProAgent VA."
              price={money(eliteCalc.total)}
              priceColor="blue"
              savings={eliteCalc.savings}
              cta="Choose Elite"
              ctaVariant="blue"
              highlight="blue"
            >
              <LineItem label="Cold Calling">
                <HrToggle accent="blue" value={elite.cold.hr} onChange={(hr) => setElite((s) => ({ ...s, cold: { hr } }))} />
              </LineItem>
              <LineItem label="Admin & Data">
                <HrToggle accent="blue" value={elite.admin.hr} onChange={(hr) => setElite((s) => ({ ...s, admin: { hr } }))} />
              </LineItem>
              <LineItem label="Manager (Ops)">
                <HrToggle accent="blue" value={elite.manager.hr} onChange={(hr) => setElite((s) => ({ ...s, manager: { hr } }))} />
              </LineItem>
              <LineItem label="Social Media Handling" />
              <LineItem label="Performance Marketing" />
              <LineItem label="SEO & Web Maintenance" />
              <LineItem label="Bookkeeping" />
              <LineItem label="Priority Support">
                <span className="rounded bg-[#3B82F6]/15 px-1.5 py-0.5 text-[10px] font-bold text-[#6ba3f5]">FREE</span>
              </LineItem>
            </TierCard>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <TierCard name="Enterprise" tagline="Multi-market portfolios, larger teams, custom volume — built around you." price="Custom" cta="Contact Sales">
              <LineItem label="Fully custom service mix" />
              <LineItem label="Volume-based pricing" />
              <LineItem label="Dedicated account team" />
            </TierCard>
          </ScrollReveal>
        </div>
      </section>

      {/* À la carte table */}
      <section className="relative border-t border-white/10 py-20 sm:py-28">
        <div className={`${wrap} max-w-4xl`}>
          <ScrollReveal>
            <h2 className="text-center font-heading text-2xl font-bold text-white sm:text-4xl">
              Or Build Your <span className="text-[#FF6A00]">Own Mix</span>
            </h2>
            <p className="mt-3 text-center text-sm text-[#999] sm:text-base">
              Every service, priced individually — market rate, our standard fee, and your current rate.
            </p>

            <div className="mt-10 overflow-x-auto">
              <table className="w-full min-w-[560px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="px-3 py-2.5 text-[11px] font-semibold uppercase tracking-wide text-[#FF8A3D]">Service</th>
                    <th className="px-3 py-2.5 text-right text-[11px] font-semibold uppercase tracking-wide text-[#FF8A3D]">Market Rate</th>
                    <th className="px-3 py-2.5 text-right text-[11px] font-semibold uppercase tracking-wide text-[#FF8A3D]">Our Full Fee</th>
                    <th className="px-3 py-2.5 text-right text-[11px] font-semibold uppercase tracking-wide text-[#FF8A3D]">Your Rate</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { key: "cold", label: "Cold Calling" },
                    { key: "admin", label: "Admin & Data Management" },
                    { key: "mgr", label: "Manager (Ops)" },
                  ].map((row) => {
                    const r = TABLE_RATES[row.key];
                    const hrs = rowHrs[row.key];
                    return (
                      <tr key={row.key} className="border-b border-white/5 hover:bg-white/[0.02]">
                        <td className="px-3 py-3.5 text-[13.5px] font-semibold text-[#eee]">
                          {row.label}
                          <span className="ml-2 inline-flex align-middle">
                            <HrToggle value={hrs} onChange={(h) => setRowHr(row.key, h)} />
                          </span>
                        </td>
                        <td className="px-3 py-3.5 text-right font-mono text-[13.5px] text-[#555] line-through">
                          ${r.mkt * hrs}/wk
                        </td>
                        <td className="px-3 py-3.5 text-right font-mono text-[13.5px] text-[#555] line-through">
                          ${r.full * hrs}/wk
                        </td>
                        <td className="px-3 py-3.5 text-right font-mono text-[15px] font-extrabold text-[#FF6A00]">
                          ${Math.round(r.cur * hrs)}/wk
                        </td>
                      </tr>
                    );
                  })}
                  {[
                    ["SMS/Email Marketing", "$800/mo", "$600/mo", "$400/mo"],
                    ["Social Media Handling", "$1,500/mo", "$700/mo", "$400/mo"],
                    ["SEO & Web Maintenance", "$1,500/mo", "$700/mo", "$400/mo"],
                    ["Website Build (≤10 pages)", "$6,000", "$1,800", "$800"],
                    ["Landing Page (1 page)", "$1,200", "$500", "$300"],
                    ["Site Maintenance", "$150/mo", "$60/mo", "$30/mo"],
                    ["Brand Guide Design", "$800", "$250", "$100"],
                    ["Performance Marketing (base)", "$1,500/mo", "$600/mo", "$400/mo"],
                    ["Ads Maintenance & Optimization", "18% of spend", "12% of spend", "10% of spend"],
                    ["Bookkeeping", "$500/mo", "$300/mo", "$200/mo"],
                    ["AI Automation Setup (5 flows)", "$2,500", "$700", "$300"],
                    ["AI Automation Maintenance", "$500/mo", "$150/mo", "$50/mo"],
                  ].map(([label, mkt, full, cur]) => (
                    <tr key={label} className="border-b border-white/5 hover:bg-white/[0.02]">
                      <td className="px-3 py-3.5 text-[13.5px] font-semibold text-[#eee]">{label}</td>
                      <td className="px-3 py-3.5 text-right font-mono text-[13.5px] text-[#555] line-through">{mkt}</td>
                      <td className="px-3 py-3.5 text-right font-mono text-[13.5px] text-[#555] line-through">{full}</td>
                      <td className="px-3 py-3.5 text-right font-mono text-[15px] font-extrabold text-[#FF6A00]">{cur}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-6 text-center text-[11.5px] leading-relaxed text-[#666]">
              Market Rate figures reflect 2026 industry research, not any single named competitor's quote.
              "Our Full Fee" is standard list pricing; "Your Rate" reflects the current active promotion. Cold
              Calling, Admin, and Manager are billed hourly per your contract — weekly totals shown above for
              clarity, toggle each independently.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Fit check */}
      <section className="relative border-t border-white/10 bg-white/[0.02] py-20 sm:py-28">
        <div className={`${wrap} max-w-3xl`}>
          <ScrollReveal>
            <SectionLabel>Fit Check</SectionLabel>
            <h2 className="mt-4 text-center font-heading text-2xl font-bold text-white sm:text-4xl">
              Low Price. <span className="text-[#FF6A00]">High Bar.</span>
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-center text-sm leading-relaxed text-[#999] sm:text-base">
              We can offer rates like this because we're selective about who we take on — not because we cut
              corners. Not every business is the right fit, and that's okay.
            </p>

            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              <div className="rounded-2xl border border-red-500/20 bg-white/[0.03] p-6">
                <p className="flex items-center gap-2 font-heading text-sm font-bold text-red-400/90">
                  <X className="h-4 w-4" strokeWidth={3} /> Probably not for you if
                </p>
                <ul className="mt-4 space-y-2.5 text-[13px] leading-relaxed text-[#ccc]">
                  <li>You're looking for the cheapest possible VA and treat cost as the only decision factor</li>
                  <li>You want a single generalist doing five jobs badly instead of a coordinated team doing five jobs well</li>
                  <li>You're not ready to hand off real ownership of a process — micromanaging defeats the purpose</li>
                  <li>You need a one-off, one-time task with no ongoing system behind it</li>
                  <li>You're not yet doing enough deal volume to need a dedicated growth engine</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-[#3B82F6]/25 bg-white/[0.03] p-6">
                <p className="flex items-center gap-2 font-heading text-sm font-bold text-[#6ba3f5]">
                  <Check className="h-4 w-4" strokeWidth={3} /> A strong fit if
                </p>
                <ul className="mt-4 space-y-2.5 text-[13px] leading-relaxed text-[#ccc]">
                  <li>You're a real estate agent, investor, or wholesaler ready to scale past what you can personally handle</li>
                  <li>You want systems and data behind your decisions, not guesswork</li>
                  <li>You're ready to delegate the operational grind so you can focus on closing</li>
                  <li>You value a long-term growth partner over a short-term task-doer</li>
                </ul>
              </div>
            </div>

            <div className="mt-10 flex justify-center">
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
