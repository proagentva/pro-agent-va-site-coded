// Futuristic cinematic frame: corner brackets, status bar, grid overlay.
// Presentational only — receives no scroll state.
export default function ReelChrome({ num, tag }) {
  return (
    <>
      {/* faint tech grid */}
      <div
        className="pointer-events-none absolute inset-0 z-10 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(100% 80% at 50% 50%, black, transparent 80%)",
          WebkitMaskImage: "radial-gradient(100% 80% at 50% 50%, black, transparent 80%)",
        }}
      />
      {/* corner brackets */}
      <div className="pointer-events-none absolute inset-4 z-30 sm:inset-6">
        <span className="absolute left-0 top-0 h-8 w-8 border-l-2 border-t-2 border-[#FF6A00]/50" />
        <span className="absolute right-0 top-0 h-8 w-8 border-r-2 border-t-2 border-[#FF6A00]/50" />
        <span className="absolute bottom-0 left-0 h-8 w-8 border-b-2 border-l-2 border-[#FF6A00]/50" />
        <span className="absolute bottom-0 right-0 h-8 w-8 border-b-2 border-r-2 border-[#FF6A00]/50" />
      </div>
      {/* status bar */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-center justify-between px-6 py-5 sm:px-10">
        <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.25em] text-white/60">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF6A00] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FF6A00]" />
          </span>
          Pro Agent VA
        </div>
        <div className="text-[11px] font-medium uppercase tracking-[0.25em] text-white/40">
          {tag} <span className="text-white/20">//</span> {num}
        </div>
      </div>
    </>
  );
}