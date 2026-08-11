import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { PhoneCall, Map, Rocket, TrendingUp, ArrowRight } from "lucide-react";
import SectionLabel from "../SectionLabel";
import SplitReveal from "../SplitReveal";
import { wrap } from "../ui";

const steps = [
  { num: "01", icon: PhoneCall, title: "Discovery Call", body: "We learn your market, goals, and current pipeline gaps." },
  { num: "02", icon: Map, title: "Custom Plan", body: "We map the right mix of services to your business." },
  { num: "03", icon: Rocket, title: "Launch", body: "Your dedicated team goes live on outreach, data, and marketing." },
  { num: "04", icon: TrendingUp, title: "Grow Together", body: "Ongoing optimization as your pipeline scales." },
];

export default function HowItWorks() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start 80%", "end 60%"] });
  const fillWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="how-it-works" ref={sectionRef} className="relative py-28 sm:py-36">
      <div className={wrap}>
        <ScrollReveal>
          <SectionLabel>How It Works</SectionLabel>
        </ScrollReveal>
        <div className="mt-6">
          <SplitReveal
            as="h2"
            className="max-w-4xl font-heading text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl"
            lines={[[{ t: "From Discovery Call to" }], [{ t: "Active Pipeline", o: true }]]}
          />
        </div>

        <div className="relative mt-16">
          <div className="absolute left-0 top-[2.75rem] hidden h-px w-full bg-white/10 md:block" />
          <motion.div
            style={{ width: fillWidth }}
            className="absolute left-0 top-[2.75rem] hidden h-px bg-gradient-to-r from-[#FF6A00] to-[#FF8A3D] shadow-[0_0_10px_rgba(255,106,0,0.7)] md:block"
          />
          <div className="grid gap-6 md:grid-cols-4">
            {steps.map((s, i) => (
              <motion.div
                key={s.num}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-70px" }}
                transition={{ duration: 0.6, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="group relative"
              >
                <div className="relative h-full rounded-2xl border border-white/10 bg-[#121212] p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-[#FF6A00]/40 hover:bg-[#141414]">
                  <span className="pointer-events-none absolute -top-4 right-4 font-heading text-6xl font-bold text-white/[0.04]">
                    {s.num}
                  </span>
                  <div className="relative inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#FF6A00]/30 bg-[#0A0A0A] text-[#FF6A00] transition-transform duration-500 group-hover:scale-110">
                    <s.icon className="h-6 w-6" strokeWidth={1.6} />
                  </div>
                  <h3 className="relative mt-6 font-heading text-xl font-semibold text-white">{s.title}</h3>
                  <p className="relative mt-2 text-sm leading-relaxed text-[#A0A0A0]">{s.body}</p>
                </div>
                {i < steps.length - 1 && (
                  <ArrowRight className="absolute -right-5 top-8 hidden h-6 w-6 -translate-y-1/2 text-[#FF6A00]/40 md:block" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ScrollReveal({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}