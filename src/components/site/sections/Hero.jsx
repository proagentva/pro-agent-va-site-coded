import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import MagneticButton from "../MagneticButton";
import Marquee from "../Marquee";
import SplitReveal from "../SplitReveal";
import FloatingShapes from "../FloatingShapes";
import { btnOrange } from "../ui";

const marqueeItems = ["Cold Calling", "Data Services", "Web & SEO", "PPC & Meta Ads", "AI Automations", "Admin & Bookkeeping"];

const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
// No loading screen any more, so the hero starts almost immediately.
const base = reduced ? 0 : 0.05;

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden pt-36 sm:pt-40">
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(65% 55% at 50% -5%, rgba(255,106,0,0.22), transparent 70%)" }}
      />
      <div
        className="pointer-events-none absolute left-1/2 top-[-220px] h-[720px] w-[1040px] -translate-x-1/2 rounded-full"
        style={{ background: "radial-gradient(closest-side, rgba(26,14,6,0.95), transparent)" }}
      />
      <FloatingShapes />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: base }}
          className="flex justify-center"
        >
          {/* The keyword line is the page's H1 for search engines; the big headline below is visual. */}
          <h1 className="inline-flex max-w-3xl items-center gap-2 rounded-full border border-[#FF6A00]/30 bg-[#FF6A00]/10 px-4 py-1.5 text-center text-[11px] font-medium uppercase tracking-[0.2em] text-[#FF8A3D]">
            Real Estate Virtual Assistants &amp; Growth Team for U.S. Investors, Agents &amp; Wholesalers
          </h1>
        </motion.div>

        <SplitReveal
          as="p"
          className="mt-10 text-center font-heading text-[clamp(2.5rem,12vw,8.5rem)] font-bold uppercase leading-[0.92] tracking-tight text-white"
          immediate
          delay={base + 0.1}
          lines={[[{ t: "Your " }, { t: "Growth", o: true }], [{ t: "Partner" }]]}
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: base + 0.25 }}
          className="mx-auto mt-7 max-w-2xl text-center text-base leading-relaxed text-[#A0A0A0] sm:text-lg"
        >
          Cold calling, data services, web &amp; SEO, paid ads, and AI automation — the back-office engine
          that lets agents, investors, and wholesalers focus on closing deals.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: base + 0.35 }}
          className="mt-10 flex flex-col items-center justify-center gap-5 sm:flex-row"
        >
          <MagneticButton href="#contact" className={btnOrange}>
            Schedule a Discovery Call
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </MagneticButton>
          <a href="#services" data-cursor className="text-sm font-medium text-[#A0A0A0] transition-colors hover:text-white">
            See our services ↓
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: base + 0.5 }}
        className="mt-20 sm:mt-24"
      >
        <Marquee items={marqueeItems} />
      </motion.div>
    </section>
  );
}