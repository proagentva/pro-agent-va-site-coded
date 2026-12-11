import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function SplitReveal({
  as: Tag = "h2",
  className,
  lines,
  delay = 0,
  stagger = 0.05,
  start = "top 92%",
  once = true,
  immediate = false,
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Animate word by word (not letter by letter) so headings land in well under a second.
    const chars = el.querySelectorAll("[data-w]");
    if (reduced) {
      gsap.set(chars, { y: 0, opacity: 1 });
      return;
    }
    gsap.set(chars, { y: "0.4em", opacity: 0 });
    if (immediate) {
      gsap.to(chars, { y: 0, opacity: 1, duration: 0.45, delay, ease: "power3.out", stagger });
      return;
    }
    const st = ScrollTrigger.create({
      trigger: el,
      start,
      once,
      onEnter: () =>
        gsap.to(chars, { y: 0, opacity: 1, duration: 0.45, delay, ease: "power3.out", stagger }),
    });
    return () => st.kill();
  }, [delay, stagger, start, once, immediate]);

  return (
    <Tag ref={ref} className={className}>
      {lines.map((segs, li) => {
        const words = [];
        segs.forEach((seg) => {
          (seg.t ?? "").split(/(\s+)/).forEach((part) => {
            if (part === "") return;
            if (/^\s+$/.test(part)) words.push({ space: true });
            else words.push({ word: part, orange: !!seg.o });
          });
        });
        return (
          <span key={li} className="block" style={{ textWrap: "balance" }}>
            {words.map((w, i) =>
              w.space ? (
                <span key={i}> </span>
              ) : (
                <span
                  key={i}
                  data-w
                  className="inline-block"
                  style={{ whiteSpace: "nowrap", color: w.orange ? "#FF6A00" : undefined, willChange: "transform, opacity" }}
                >
                  {w.word}
                </span>
              )
            )}
          </span>
        );
      })}
    </Tag>
  );
}