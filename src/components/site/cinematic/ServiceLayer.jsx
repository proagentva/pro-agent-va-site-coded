import { useEffect, useRef, useState } from "react";
import { motion, useTransform, useMotionValue, useMotionValueEvent, useSpring } from "framer-motion";
import ReelChrome from "./ReelChrome";
import ServiceOverlay from "./ServiceOverlay";

const reduced =
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const STEP_BAND = { start: 0.28, end: 0.82 };

/**
 * One crossfading layer in the continuous service sequence.
 * - Opacity ramps in/out around its segment boundaries (cinematic crossfade).
 * - Video scrubs (currentTime) with local scroll progress while active.
 * - Text stages (Title → Capabilities → Result) crossfade with local progress.
 * - Masked clip-path reveals on the title.
 * - Subtle mouse parallax on video + content layers.
 * - Preloads when adjacent to the active layer so handoffs never buffer.
 */
export default function ServiceLayer({ service, index, total, progress, activeIndex }) {
  const videoRef = useRef(null);
  const scrubRef = useRef(null);
  const stepRefs = useRef([]);
  const titleRef = useRef(null);
  const lastStep = useRef(-2);
  const [duration, setDuration] = useState(0);

  // Mouse parallax
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 40, damping: 20, mass: 0.5 });
  const sy = useSpring(my, { stiffness: 40, damping: 20, mass: 0.5 });

  const segStart = index / total;
  const segEnd = (index + 1) / total;
  const w = 0.5 / total; // crossfade half-window

  const shouldLoad = Math.abs(index - activeIndex) <= 1;

  // Layer opacity — ramps across both edges so neighbours crossfade.
  const opacity = useTransform(progress, (v) => {
    if (v <= segStart - w || v >= segEnd + w) return 0;
    if (v < segStart + w) return (v - (segStart - w)) / (2 * w);
    if (v > segEnd - w) return (segEnd + w - v) / (2 * w);
    return 1;
  });

  const local = useTransform(progress, [segStart, segEnd], [0, 1], { clamp: true });

  // Stage A — Title + Description (clip-path mask reveal)
  const stageAOpacity = useTransform(local, [0.0, 0.1, 0.22, 0.3], [0, 1, 1, 0]);
  const stageAy = useTransform(local, [0.0, 0.3], [50, -50]);
  const clipReveal = useTransform(local, [0.0, 0.08, 0.18], [0, 0.5, 1]);
  const titleY = useTransform(local, [0.0, 0.08, 0.2], [0.8, 0.4, 0]);
  const tracking = useTransform(local, [0.0, 0.12], ["0.15em", "-0.02em"]);

  // Stage B — Capabilities
  const stageBOpacity = useTransform(local, [0.24, 0.32, 0.82, 0.9], [0, 1, 1, 0]);
  const stageBy = useTransform(local, [0.24, 0.9], [30, -30]);

  // Stage C — Result / CTA
  const stageCOpacity = useTransform(local, [0.82, 0.92], [0, 1]);
  const stageCy = useTransform(local, [0.82, 0.94], [40, 0]);
  const stageCscale = useTransform(local, [0.82, 0.98], [0.96, 1]);

  // Video scale — subtle breathing
  const videoScale = useTransform(local, [0, 1], [1.14, 1.0]);
  // Video parallax offset from mouse
  const videoX = useTransform(sx, [-1, 1], [-12, 12]);
  const videoY = useTransform(sy, [-1, 1], [-8, 8]);
  const contentX = useTransform(sx, [-1, 1], [8, -8]);
  const contentY = useTransform(sy, [-1, 1], [5, -5]);

  useMotionValueEvent(progress, "change", (v) => {
    const lp = Math.max(0, Math.min(1, (v - segStart) * total));

    // scrub the active layer's video
    const vid = videoRef.current;
    if (vid && duration && index === activeIndex && !reduced) {
      const t = Math.min(lp * duration, duration - 0.05);
      if (Math.abs(vid.currentTime - t) > 0.04) {
        try { vid.currentTime = t; } catch { /* not seekable yet */ }
      }
    }

    if (scrubRef.current) scrubRef.current.style.transform = `scaleX(${lp})`;

    // Clip-path reveal on title
    if (titleRef.current && !reduced) {
      const cp = Math.max(0, Math.min(1, (v - segStart) * total * 1.5 - 0.05));
      titleRef.current.style.clipPath = `inset(${(1 - cp) * 100}% 0 0 0)`;
    }

    // Capabilities steps
    const steps = service.steps.length;
    let idx;
    if (lp < STEP_BAND.start) idx = -1;
    else if (lp >= STEP_BAND.end) idx = steps - 1;
    else idx = Math.min(steps - 1, Math.floor(((lp - STEP_BAND.start) / (STEP_BAND.end - STEP_BAND.start)) * steps));
    if (idx !== lastStep.current) {
      lastStep.current = idx;
      stepRefs.current.forEach((el, i) => {
        if (!el) return;
        const on = i <= idx;
        el.style.opacity = on ? "1" : "0.25";
        el.style.transform = on ? "translateX(0)" : "translateX(-12px)";
      });
    }
  });

  // Mouse parallax handler
  useEffect(() => {
    if (reduced) return;
    if (index !== activeIndex) return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine) return;

    const onMove = (e) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      mx.set((e.clientX - cx) / cx);
      my.set((e.clientY - cy) / cy);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [index, activeIndex, mx, my]);

  // Reduced-motion: autoplay/pause
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || !reduced) return;
    if (index === activeIndex) vid.play().catch(() => {});
    else vid.pause();
  }, [activeIndex, index]);

  const Icon = service.icon;

  return (
    <motion.div className="absolute inset-0 z-0" style={{ opacity, willChange: "opacity" }}>
      {/* Cinematic video with mouse parallax */}
      <motion.div style={{ x: videoX, y: videoY }} className="absolute inset-0">
        <motion.video
          ref={videoRef}
          src={shouldLoad ? service.video : undefined}
          poster={service.poster}
          muted
          loop={reduced}
          playsInline
          preload="auto"
          onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
          style={{ scale: reduced ? 1 : videoScale }}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </motion.div>

      {/* legibility + brand lighting */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/92 via-black/45 to-black/80" />
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(60% 60% at 28% 42%, rgba(255,106,0,0.18), transparent 65%)" }}
      />
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(120% 120% at 50% 50%, transparent 45%, rgba(0,0,0,0.72) 100%)" }}
      />

      <ReelChrome num={service.num} tag={service.tag} />

      {/* Futuristic HUD overlay */}
      <ServiceOverlay num={service.num} localProgress={local} />

      {/* content — three crossfading stages anchored in place */}
      <motion.div
        style={{ x: contentX, y: contentY }}
        className="relative z-20 mx-auto h-full w-full max-w-7xl px-6 sm:px-10"
      >
        {/* Stage A — Title + Description (masked reveal) */}
        <motion.div
          style={{ opacity: stageAOpacity, y: stageAy }}
          className="absolute left-0 top-1/2 max-w-2xl -translate-y-1/2"
        >
          <div className="mb-5 flex items-center gap-3">
            <Icon className="h-6 w-6 text-[#FF6A00]" strokeWidth={1.5} />
            <span className="text-[11px] font-medium uppercase tracking-[0.3em] text-white/60">
              {service.tag}
            </span>
          </div>
          <div ref={titleRef} style={{ clipPath: reduced ? "none" : "inset(100% 0 0 0)" }}>
            <motion.h3
              style={{ y: reduced ? 0 : titleY, letterSpacing: reduced ? undefined : tracking }}
              className="font-heading text-[clamp(2rem,5.5vw,4.5rem)] font-bold leading-[0.95] tracking-tight text-white"
            >
              {service.title}
            </motion.h3>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg"
          >
            {service.description}
          </motion.p>
        </motion.div>

        {/* Stage B — Capabilities */}
        <motion.div
          style={{ opacity: stageBOpacity, y: stageBy }}
          className="absolute left-0 top-1/2 max-w-xl -translate-y-1/2"
        >
          <p className="mb-6 text-[11px] font-medium uppercase tracking-[0.3em] text-[#FF6A00]">
            Key Capabilities
          </p>
          <ol className="space-y-3">
            {service.steps.map((s, i) => (
              <li
                key={s}
                ref={(el) => (stepRefs.current[i] = el)}
                className="flex items-center gap-4 transition-all duration-500"
                style={{ opacity: 0.25, transform: "translateX(-12px)" }}
              >
                <span className="font-heading text-sm font-bold text-white/40">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="h-px w-8 bg-white/20" />
                <span className="font-heading text-xl font-semibold text-white sm:text-2xl">
                  {s}
                </span>
              </li>
            ))}
          </ol>
        </motion.div>

        {/* Stage C — Result + CTA */}
        <motion.div
          style={{ opacity: stageCOpacity, y: stageCy, scale: stageCscale }}
          className="absolute left-0 top-1/2 max-w-2xl -translate-y-1/2"
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-[#FF6A00]">
            The Outcome
          </p>
          <p className="mt-3 font-heading text-[clamp(1.5rem,3.6vw,2.75rem)] font-bold leading-tight text-white">
            {service.result}
          </p>
          <a
            href="#contact"
            data-cursor
            className="group mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FF6A00] to-[#FF8A3D] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_30px_-10px_rgba(255,106,0,0.7)] transition-shadow duration-300 hover:shadow-[0_0_55px_-8px_rgba(255,106,0,0.95)]"
          >
            Start with {service.shortName}
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </a>
        </motion.div>
      </motion.div>

      {/* bottom scrubber */}
      <div className="absolute inset-x-0 bottom-0 z-30 px-6 pb-6 sm:px-10 sm:pb-8">
        <div className="mx-auto flex max-w-7xl items-center gap-4">
          <span className="text-[10px] font-medium uppercase tracking-[0.25em] text-white/40">
            {service.num}
          </span>
          <div className="relative h-px flex-1 bg-white/15">
            <div
              ref={scrubRef}
              className="absolute inset-y-0 left-0 w-full origin-left bg-[#FF6A00]"
              style={{ transform: "scaleX(0)" }}
            />
          </div>
          <span className="text-[10px] font-medium uppercase tracking-[0.25em] text-white/40">
            {service.tag}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
