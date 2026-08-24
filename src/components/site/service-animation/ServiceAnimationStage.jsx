export default function ServiceAnimationStage({ icon, alt, glow = "#FF6A00", overlay, caption }) {
  return (
    <div>
      <div
        className="relative mx-auto flex h-[320px] w-full max-w-[440px] items-center justify-center overflow-hidden rounded-2xl border border-white/5 sm:h-[380px]"
        style={{
          background: `radial-gradient(ellipse at center, ${glow}22 0%, rgba(10,10,10,1) 70%)`,
        }}
      >
        <div className="animate-scene-pulse relative flex h-[220px] w-[220px] items-center justify-center sm:h-[260px] sm:w-[260px]">
          <img
            src={icon}
            alt={alt}
            draggable={false}
            className="relative z-[1] h-full w-full object-contain"
            style={{ filter: `drop-shadow(0 0 18px ${glow}55) drop-shadow(0 0 40px ${glow}33)` }}
          />
          {overlay}
        </div>
      </div>
      {caption && <p className="mt-5 text-center text-[13px] text-[#6b6b6b]">{caption}</p>}
    </div>
  );
}
