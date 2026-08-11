import { ArrowRight, Globe, Phone } from "lucide-react";
import ScrollReveal from "../ScrollReveal";
import MagneticButton from "../MagneticButton";
import Logo from "../Logo";
import FloatingShapes from "../FloatingShapes";
import { wrap, btnOrange } from "../ui";

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden py-28 sm:py-36">
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(50% 60% at 10% 100%, rgba(255,106,0,0.16), transparent 60%), radial-gradient(50% 60% at 90% 0%, rgba(255,106,0,0.14), transparent 60%)" }}
      />
      <FloatingShapes />
      <div className={`${wrap} relative text-center`}>
        <ScrollReveal>
          <div className="flex justify-center">
            <Logo variant="stacked" />
          </div>
        </ScrollReveal>
        <ScrollReveal delay={0.08}>
          <h2 className="mx-auto mt-10 max-w-4xl font-heading text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl">
            Let's <span className="text-[#FF6A00]">Grow</span> Your Real Estate Business, <span className="text-[#FF6A00]">Together.</span>
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={0.14}>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#A0A0A0] sm:text-lg">
            Book a discovery call and let's map the right mix of cold calling, data, marketing, and automation
            for your pipeline.
          </p>
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <div className="mt-10 flex justify-center">
            <MagneticButton href="#contact" className={`${btnOrange} px-9 py-4 text-base`}>
              Schedule a Discovery Call
              <ArrowRight className="h-5 w-5" />
            </MagneticButton>
          </div>
        </ScrollReveal>
        <ScrollReveal delay={0.26}>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 text-sm text-[#A0A0A0] sm:flex-row sm:gap-8">
            <span className="inline-flex items-center gap-2">
              <Globe className="h-4 w-4 text-[#FF6A00]" /> proagentva.com
            </span>
            <span className="inline-flex items-center gap-2">
              <Phone className="h-4 w-4 text-[#FF6A00]" /> +92-304-5991593
            </span>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}