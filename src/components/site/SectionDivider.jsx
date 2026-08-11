import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function SectionDivider({ className }) {
  const ref = useRef(null);

  useEffect(() => {
    if (reduced) return;
    const el = ref.current;
    const tw = gsap.fromTo(
      el,
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top 92%", end: "top 72%", scrub: 0.4 },
      }
    );
    return () => {
      if (tw.scrollTrigger) tw.scrollTrigger.kill();
    };
  }, []);

  return (
    <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
      <div
        ref={ref}
        className={`h-px w-full origin-left bg-gradient-to-r from-[#FF6A00]/60 via-white/15 to-transparent ${className || ""}`}
      />
    </div>
  );
}