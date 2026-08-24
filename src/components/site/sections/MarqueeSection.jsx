import { Sparkles } from "lucide-react";

const rowA = ["AI Automation", "Lead Gen", "Cold Calling", "Data Services", "Web & SEO", "Admin & Bookkeeping"];
const rowB = ["PPC & Meta Ads", "Outbound Prospecting", "CRM Management", "Skip Tracing", "Live Transfers"];

function Row({ items, reverse }) {
  const anim = reverse ? "animate-marquee-rev" : "animate-marquee";
  return (
    <div className="relative flex overflow-hidden">
      <div className={`flex w-max ${anim}`}>
        {[0, 1, 2, 3].map((k) => (
          <div key={k} className="flex shrink-0 items-center gap-8 px-8">
            {items.map((it, i) => (
              <span key={i} className="flex items-center gap-8">
                <span className="font-heading text-4xl font-bold uppercase tracking-tight text-white/90 sm:text-6xl md:text-7xl">
                  {it}
                </span>
                <Sparkles className="h-6 w-6 shrink-0 text-[#FF6A00] sm:h-9 sm:w-9" strokeWidth={1.5} />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function MarqueeSection() {
  return (
    <section className="relative overflow-hidden border-y border-white/10 bg-[#070707] py-10 sm:py-14">
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(60% 80% at 50% 50%, rgba(255,106,0,0.06), transparent 70%)" }}
      />
      <div className="relative space-y-3 sm:space-y-5">
        <Row items={rowA} />
        <Row items={rowB} reverse />
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#070707] to-transparent sm:w-40" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#070707] to-transparent sm:w-40" />
    </section>
  );
}