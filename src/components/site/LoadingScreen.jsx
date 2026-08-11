import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import LogoMark from "./LogoMark";

const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function LoadingScreen() {
  const [done, setDone] = useState(reduced);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (reduced) return;
    let c = 0;
    const id = setInterval(() => {
      c = Math.min(100, c + Math.random() * 16 + 6);
      setCount(Math.floor(c));
      if (c >= 100) clearInterval(id);
    }, 110);
    const t = setTimeout(() => setDone(true), 1700);
    return () => {
      clearInterval(id);
      clearTimeout(t);
    };
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-[#0A0A0A]"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <div
            className="pointer-events-none absolute inset-0"
            style={{ background: "radial-gradient(50% 50% at 50% 50%, rgba(255,106,0,0.12), transparent 70%)" }}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-4 rounded-full border border-dashed border-[#FF6A00]/30"
            />
            <LogoMark className="h-16 w-16" />
          </motion.div>
          <div className="relative mt-10 font-heading text-6xl font-bold tabular-nums text-white">
            <span className="text-[#FF6A00]">{count}</span>
            <span className="text-white/25">%</span>
          </div>
          <div className="relative mt-2 text-xs font-medium uppercase tracking-[0.3em] text-[#6b6b6b]">
            Pro Agent VA
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}