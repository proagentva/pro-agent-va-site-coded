import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

// Renders the final number in the HTML (so search engines, AI crawlers and screen
// readers read "13+", not "0+"). In the browser, a number that is still below the
// fold is reset to 0 before it is painted and counts up when it scrolls into view.
export default function CountUp({ to, prefix = "", suffix = "", duration = 1.4, className }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [val, setVal] = useState(to);
  const [animate, setAnimate] = useState(false);

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top > window.innerHeight) {
      setVal(0);
      setAnimate(true);
    }
  }, []);

  useEffect(() => {
    if (!inView || !animate) return;
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(to * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, animate, to, duration]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {val}
      {suffix}
    </span>
  );
}
