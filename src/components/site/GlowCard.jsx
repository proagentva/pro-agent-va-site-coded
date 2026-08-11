import { useRef } from "react";
import { motion } from "framer-motion";

export default function GlowCard({ children, className, delay = 0, hover = true, icon: Icon, title, body, tilt = false }) {
  const inner = useRef(null);

  const onMove = (e) => {
    const el = inner.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
    if (tilt) {
      const rx = (0.5 - py) * 7;
      const ry = (px - 0.5) * 7;
      el.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    }
  };
  const reset = () => {
    const el = inner.current;
    if (el) el.style.transform = "";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      className={hover ? "group" : ""}
    >
      <div
        ref={inner}
        onMouseMove={onMove}
        onMouseLeave={reset}
        className={`relative h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-7 backdrop-blur-sm transition-[transform,border-color,box-shadow] duration-300 will-change-transform ${
          hover ? "hover:-translate-y-1.5 hover:border-[#FF6A00]/45 hover:shadow-[0_0_45px_-14px_rgba(255,106,0,0.6)]" : ""
        } ${className || ""}`}
      >
        <div
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: "radial-gradient(240px circle at var(--mx,50%) var(--my,50%), rgba(255,106,0,0.18), transparent 65%)" }}
        />
        <div
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ boxShadow: "inset 0 0 55px -26px rgba(255,106,0,0.65)" }}
        />
        <div className="relative">
          {Icon && (
            <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#FF6A00]/30 bg-[#FF6A00]/10 text-[#FF6A00] transition-transform duration-500 group-hover:scale-110">
              <Icon className="h-6 w-6" strokeWidth={1.6} />
            </div>
          )}
          {title && <h3 className="font-heading text-lg font-semibold text-white">{title}</h3>}
          {body && <p className="mt-2 text-sm leading-relaxed text-[#A0A0A0]">{body}</p>}
          {children}
        </div>
      </div>
    </motion.div>
  );
}