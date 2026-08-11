import { useEffect } from "react";
import { motion, useMotionValue, useSpring, useMotionTemplate } from "framer-motion";

export default function MouseGlow() {
  const x = useMotionValue(typeof window !== "undefined" ? window.innerWidth / 2 : 0);
  const y = useMotionValue(typeof window !== "undefined" ? window.innerHeight / 2 : 0);
  const sx = useSpring(x, { stiffness: 50, damping: 20, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 50, damping: 20, mass: 0.6 });
  const bg = useMotionTemplate`radial-gradient(420px circle at ${sx}px ${sy}px, rgba(255,106,0,0.07), transparent 65%)`;

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("mousemove", move, { passive: true });
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);

  return (
    <motion.div
      aria-hidden
      style={{ background: bg }}
      className="pointer-events-none fixed inset-0 z-[3] hidden md:block mix-blend-screen"
    />
  );
}