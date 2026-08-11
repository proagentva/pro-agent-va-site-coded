import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote, ArrowLeft, ArrowRight } from "lucide-react";
import SectionLabel from "../SectionLabel";
import ScrollReveal from "../ScrollReveal";
import SplitReveal from "../SplitReveal";
import Parallax from "../Parallax";
import { wrap } from "../ui";

const testimonials = [
  {
    quote:
      "Pro Agent VA rebuilt our entire outbound engine. Within the first 60 days our qualified seller appointments tripled — and I finally stopped spending evenings on the dialer.",
    name: "Marcus Reeves",
    role: "Top-Producing Agent · Phoenix, AZ",
    initials: "MR",
  },
  {
    quote:
      "Their cold-calling and data team found deals we never would have touched. Two acquisitions in the first quarter that paid for the service many times over.",
    name: "Danielle Cho",
    role: "Investor · Atlanta, GA",
    initials: "DC",
  },
  {
    quote:
      "The AI follow-up automations alone changed our business. Every lead gets nurtured instantly now — we stopped leaking deals to slow response times.",
    name: "Tyler Brandt",
    role: "Wholesaler · Dallas–Fort Worth, TX",
    initials: "TB",
  },
  {
    quote:
      "Professional, consistent, and genuinely invested in our numbers. It feels less like a vendor and more like a growth partner that happens to run our back office.",
    name: "Priya Nair",
    role: "Broker-Owner · Austin, TX",
    initials: "PN",
  },
];

const AUTOPLAY_MS = 7000;

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = testimonials.length;

  const go = useCallback(
    (dir) => setIndex((i) => (i + dir + count) % count),
    [count]
  );

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % count), AUTOPLAY_MS);
    return () => clearInterval(t);
  }, [paused, count]);

  const active = testimonials[index];

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden py-28 sm:py-36"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Subtle parallax background fields */}
      <Parallax speed={0.14} className="pointer-events-none absolute inset-0">
        <div
          className="absolute left-1/2 top-[-12%] h-[420px] w-[820px] -translate-x-1/2 rounded-full opacity-70"
          style={{ background: "radial-gradient(closest-side, rgba(255,106,0,0.16), transparent)" }}
        />
        <div
          className="absolute bottom-[-18%] right-[-6%] h-[360px] w-[640px] rounded-full opacity-60"
          style={{ background: "radial-gradient(closest-side, rgba(255,138,61,0.12), transparent)" }}
        />
      </Parallax>
      <Parallax speed={-0.08} className="pointer-events-none absolute inset-0">
        <span className="absolute left-[-2%] top-[8%] select-none font-heading text-[28vw] font-bold leading-none text-white/[0.025] sm:text-[22vw]">
          “
        </span>
        <span className="absolute right-[-1%] bottom-[4%] select-none font-heading text-[28vw] font-bold leading-none text-white/[0.025] sm:text-[22vw]">
          ”
        </span>
      </Parallax>

      <div className={wrap}>
        <ScrollReveal>
          <SectionLabel>Client Success Stories</SectionLabel>
        </ScrollReveal>
        <SplitReveal
          as="h2"
          className="mt-6 max-w-4xl font-heading text-[clamp(2rem,5.5vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-white"
          lines={[[{ t: "Trusted by " }, { t: "Real Estate Operators", o: true }], [{ t: "Who Close More Deals" }]]}
        />
      </div>

      {/* Full-width slider stage */}
      <div className="relative mt-14 sm:mt-20">
        <div className="relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={index}
              initial={{ opacity: 0, y: 28, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -28, filter: "blur(6px)" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto max-w-5xl px-5 text-center sm:px-8"
            >
              <div className="mx-auto mb-8 flex justify-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-[#FF6A00] text-[#FF6A00]" strokeWidth={1.5} />
                ))}
              </div>

              <Quote className="mx-auto mb-8 h-9 w-9 text-[#FF6A00]/70" strokeWidth={1.5} />

              <p className="mx-auto max-w-4xl font-heading text-2xl font-medium leading-snug tracking-tight text-white sm:text-3xl md:text-[2.5rem] md:leading-[1.18]">
                {active.quote}
              </p>

              <div className="mt-10 flex items-center justify-center gap-4">
                <div className="grid h-12 w-12 place-items-center rounded-full border border-[#FF6A00]/30 bg-[#FF6A00]/10 text-sm font-semibold text-[#FF8A3D]">
                  {active.initials}
                </div>
                <div className="text-left">
                  <p className="font-semibold text-white">{active.name}</p>
                  <p className="text-sm text-[#A0A0A0]">{active.role}</p>
                </div>
              </div>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="mt-12 flex items-center justify-center gap-6">
          <button
            type="button"
            aria-label="Previous testimonial"
            onClick={() => go(-1)}
            className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white/80 transition-colors duration-300 hover:border-[#FF6A00]/60 hover:text-white"
          >
            <ArrowLeft className="h-5 w-5" strokeWidth={1.75} />
          </button>

          <div className="flex items-center gap-2.5">
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to testimonial ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  i === index ? "w-8 bg-[#FF6A00]" : "w-1.5 bg-white/25 hover:bg-white/50"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            aria-label="Next testimonial"
            onClick={() => go(1)}
            className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white/80 transition-colors duration-300 hover:border-[#FF6A00]/60 hover:text-white"
          >
            <ArrowRight className="h-5 w-5" strokeWidth={1.75} />
          </button>
        </div>
      </div>
    </section>
  );
}