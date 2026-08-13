import { useRef, useState, useCallback } from "react";
import { useScroll, useMotionValueEvent } from "framer-motion";
import ServiceLayer from "./ServiceLayer";
import ServiceNav from "./ServiceNav";

/**
 * Continuous cinematic sequence: a single pinned viewport where all five
 * services live as crossfading layers driven by one global scroll progress.
 * Feels like one unbroken reel — no gaps, cuts, or fade-to-black between services.
 */
export default function CinematicServiceSequence({ services }) {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const lastActive = useRef(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const total = services.length;
    let idx = Math.floor(v * total);
    idx = Math.max(0, Math.min(total - 1, idx));
    if (idx !== lastActive.current) {
      lastActive.current = idx;
      setActiveIndex(idx);
    }
  });

  const handleNavigate = useCallback(
    (i) => {
      const el = sectionRef.current;
      if (!el) return;
      const target = el.offsetTop + (el.offsetHeight * (i / services.length)) + 2;
      window.scrollTo({ top: target, behavior: "smooth" });
    },
    [services.length]
  );

  return (
    <section
      ref={sectionRef}
      className="relative bg-black"
      style={{ height: `${services.length * 90}vh` }}
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        {services.map((s, i) =>
          Math.abs(i - activeIndex) <= 1 ? (
            <ServiceLayer
              key={s.num}
              service={s}
              index={i}
              total={services.length}
              progress={scrollYProgress}
              activeIndex={activeIndex}
            />
          ) : null
        )}
        <ServiceNav
          services={services}
          activeIndex={activeIndex}
          onNavigate={handleNavigate}
        />
      </div>
    </section>
  );
}
