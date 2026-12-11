export default function Marquee({ items, reverse = false, speed = "normal" }) {
  const animClass = reverse ? "animate-marquee-rev" : speed === "slow" ? "animate-marquee-slow" : "animate-marquee";
  const Row = (hidden) => (
    <div className="flex shrink-0 items-center gap-10 px-5" aria-hidden={hidden || undefined}>
      {items.map((it, i) => (
        <span key={i} className="flex items-center gap-10">
          <span className="font-heading text-xl font-semibold uppercase tracking-tight text-white/85 sm:text-2xl">
            {it}
          </span>
          <span className="text-[#FF6A00]" aria-hidden>•</span>
        </span>
      ))}
    </div>
  );
  return (
    <div className="relative flex overflow-hidden border-y border-white/10 bg-white/[0.02] py-5">
      <div className={`flex w-max ${animClass}`}>
        {Row(false)}
        {Row(true)}
        {Row(true)}
        {Row(true)}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#0A0A0A] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#0A0A0A] to-transparent" />
    </div>
  );
}