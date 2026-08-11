import { useEffect, useRef, useState } from "react";
import { motion, useTransform, useMotionValueEvent } from "framer-motion";
import ReelChrome from "./ReelChrome";

const reduced =
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const STEP_BAND = { start: 0.3, end: 0.84 };

/**
 * One crossfading layer in the continuous service sequence.
 * - Opacity ramps in/out around its segment boundaries (cinematic crossfade).
 * - Video scrubs (currentTime) with local scroll progress while it is the active layer.
 * - Text stages (Title → Process → Result) crossfade with local progress.
 * - Preloads when adjacent to the active layer so the handoff never buffers.
 */
export default function ServiceLayer({ service, index, total, progress, activeIndex }) {
  const videoRef = useRef(null);
  const scrubRef = useRef(null);
  const stepRefs = useRef([]);
  const lastStep = useRef(-2);
  const [duration, setDuration] = useState(0);

  const segStart = index / total;
  const segEnd = (index + 1) / total;
  const w = 0.5 / total; // crossfade half-window (overlaps neighbours)

  const shouldLoad = Math.abs(index - activeIndex) <= 1;

  // Layer opacity — ramps across both edges so neighbours crossfade.
  const opacity = useTransform(progress, (v) => {
    if (v <= segStart - w || v >= segEnd + w) return 0;
    if (v < segStart + w) return (v - (segStart - w)) / (2 * w);
    if (v > segEnd - w) return (segEnd + w - v) / (2 * w);
    return 1;
  });

  const local = useTransform(progress, [segStart, segEnd], [0, 1], { clamp: true });

  const stageA = useTransform(local, [0.0, 0.12, 0.24, 0.3], [0, 1, 1, 0]);
  const stageAy = useTransform(local, [0.0, 0.3], [40, -40]);
  const stageB = useTransform(local, [0.26, 0.34, 0.84, 0.92], [0, 1, 1, 0]);
  const stageBy = useTransform(local, [0.26, 0.92], [30, -30]);
  const stageC = useTransform(local, [0.84, 0.94], [0, 1]);
  const stageCy = useTransform(local, [0.84, 0.96], [40, 0]);
  const stageCscale = useTransform(local, [0.84, 0.98], [0.96, 1]);
  const videoScale = useTransform(local, [0, 1], [1.12, 1.0]);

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
        el.style.opacity = on ? "1" : "0.28";
        el.style.transform = on ? "translateX(0)" : "translateX(-10px)";
      });
    }
  });

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || !reduced) return;
    if (index === activeIndex) vid.play().catch(() => {});
    else vid.pause();
  }, [activeIndex, index]);

  const Icon = service.icon;

  return (
    <motion.div className="absolute inset-0 z-0" style={{ opacity, willChange: "opacity" }}>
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
      {/* legibility + brand lighting */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/45 to-black/75" />
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(60% 60% at 28% 42%, rgba(255,106,0,0.18), transparent 65%)" }}
      />
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(120% 120% at 50% 50%, transparent 45%, rgba(0,0,0,0.72) 100%)" }}
      />

      <ReelChrome num={service.num} tag={service.tag} />

      {/* content — three crossfading stages anchored in place */}
      <div className="relative z-20 mx-auto h-full w-full max-w-7xl px-6 sm:px-10">
        {/* Stage A — Title + Intro */}
        <motion.div style={{ opacity: stageA, y: stageAy }} className="absolute left-0 top-1/2 max-w-2xl -translate-y-1/2">
          <div className="mb-5 flex items-center gap-3">
            <Icon className="h-6 w-6 text-[#FF6A00]" strokeWidth={1.5} />
            <span className="text-[11px] font-medium uppercase tracking-[0.3em] text-white/60">{service.tag}</span>
          </div>
          <h3 className="font-heading text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[0.95] tracking-tight text-white">
            {service.title}
          </h3>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">{service.intro}</p>
        </motion.div>

        {/* Stage B — Process steps */}
        <motion.div style={{ opacity: stageB, y: stageBy }} className="absolute left-0 top-1/2 max-w-xl -translate-y-1/2">
          <p className="mb-6 text-[11px] font-medium uppercase tracking-[0.3em] text-[#FF6A00]">The Process</p>
          <ol className="space-y-3">
            {service.steps.map((s, i) => (
              <li
                key={s}
                ref={(el) => (stepRefs.current[i] = el)}
                className="flex items-center gap-4 transition-all duration-500"
                style={{ opacity: 0.28, transform: "translateX(-10px)" }}
              >
                <span className="font-heading text-sm font-bold text-white/40">{String(i + 1).padStart(2, "0")}</span>
                <span className="h-px w-8 bg-white/20" />
                <span className="font-heading text-xl font-semibold text-white sm:text-2xl">{s}</span>
              </li>
            ))}
          </ol>
        </motion.div>

        {/* Stage C — Result */}
        <motion.div style={{ opacity: stageC, y: stageCy, scale: stageCscale }} className="absolute left-0 top-1/2 max-w-2xl -translate-y-1/2">
          <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-[#FF6A00]">The Result</p>
          <p className="mt-3 font-heading text-[clamp(1.5rem,3.6vw,2.75rem)] font-bold leading-tight text-white">
            {service.result}
          </p>
        </motion.div>
      </div>

      {/* bottom scrubber */}
      <div className="absolute inset-x-0 bottom-0 z-30 px-6 pb-6 sm:px-10 sm:pb-8">
        <div className="mx-auto flex max-w-7xl items-center gap-4">
          <span className="text-[10px] font-medium uppercase tracking-[0.25em] text-white/40">{service.num}</span>
          <div className="relative h-px flex-1 bg-white/15">
            <div ref={scrubRef} className="absolute inset-y-0 left-0 w-full origin-left bg-[#FF6A00]" style={{ transform: "scaleX(0)" }} />
          </div>
          <span className="text-[10px] font-medium uppercase tracking-[0.25em] text-white/40">{service.tag}</span>
        </div>
      </div>
    </motion.div>
  );
}