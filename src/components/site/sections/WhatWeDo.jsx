import { motion } from "framer-motion";
import ScrollReveal from "../ScrollReveal";
import { wrap } from "../ui";

/**
 * Dramatic transition into the Services section.
 * Acts as a cinematic curtain between "Who We Serve" and the
 * immersive service deep-dive sequence below it.
 */
export default function WhatWeDo() {
  return (
    <section id="services" className="relative overflow-hidden bg-black pb-8 pt-32 sm:pb-10 sm:pt-44">
      {/* orange energy glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(50% 60% at 50% 50%, rgba(255,106,0,0.10), transparent 70%)",
        }}
      />
      {/* horizontal light trail */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="absolute left-0 top-1/2 h-px w-full origin-left bg-gradient-to-r from-transparent via-[#FF6A00]/40 to-transparent"
      />

      <div className={`${wrap} relative text-center`}>
        <ScrollReveal>
          <span className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#FF6A00]">
            <span className="h-px w-8 bg-[#FF6A00]/60" />
            Services
            <span className="h-px w-8 bg-[#FF6A00]/60" />
          </span>
        </ScrollReveal>

        <motion.h2
          initial={{ opacity: 0, filter: "blur(12px)" }}
          whileInView={{ opacity: 1, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-8 max-w-4xl font-heading text-[clamp(2rem,6vw,4.5rem)] font-bold leading-[1.0] tracking-tight text-white"
        >
          Five Functions.
          <br />
          <span className="text-[#FF6A00]">One Growth Engine.</span>
        </motion.h2>

        <ScrollReveal delay={0.2}>
          <p className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-[#A0A0A0] sm:text-lg">
            Each service is a specialist team. Together, they form one seamless back-office
            engine built to grow your real estate business.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
