export default function AutomationsAnimation({ caption }) {
  return (
    <div>
      <div
        className="relative mx-auto flex h-[320px] w-full max-w-[440px] items-center justify-center overflow-hidden rounded-2xl border border-white/5 sm:h-[380px]"
        style={{ background: "radial-gradient(ellipse at center, rgba(255,106,0,0.08) 0%, rgba(10,10,10,1) 70%)" }}
      >
        <div className="animate-scene-pulse h-[220px] w-[220px] sm:h-[260px] sm:w-[260px]">
          <svg width="100%" height="100%" viewBox="0 0 512 512">
            <g
              className="gear-ring gear-glow"
              fill="none"
              stroke="#FF6A00"
              strokeWidth="18"
              strokeLinecap="round"
              strokeLinejoin="round"
              transform="translate(256,256)"
            >
              <circle r="130" />
              <circle r="60" />
              <line x1="0" y1="-175" x2="0" y2="-135" />
              <line x1="0" y1="175" x2="0" y2="135" />
              <line x1="-175" y1="0" x2="-135" y2="0" />
              <line x1="175" y1="0" x2="135" y2="0" />
              <line x1="-124" y1="-124" x2="-95" y2="-95" />
              <line x1="124" y1="124" x2="95" y2="95" />
              <line x1="-124" y1="124" x2="-95" y2="95" />
              <line x1="124" y1="-124" x2="95" y2="-95" />
            </g>
            <g className="chip-glow" fill="none" stroke="#FFFFFF" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round">
              <rect x="196" y="196" width="120" height="120" rx="10" />
              <line x1="226" y1="196" x2="226" y2="176" />
              <line x1="256" y1="196" x2="256" y2="176" />
              <line x1="286" y1="196" x2="286" y2="176" />
              <line x1="226" y1="316" x2="226" y2="336" />
              <line x1="256" y1="316" x2="256" y2="336" />
              <line x1="286" y1="316" x2="286" y2="336" />
            </g>
            <text x="223" y="271" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="42" fill="#FFFFFF">
              AI
            </text>
            <g className="circuit-glow" fill="none" stroke="#3B82F6" strokeWidth="12" strokeLinecap="round">
              <line x1="256" y1="196" x2="256" y2="70" />
              <line x1="316" y1="256" x2="440" y2="256" />
              <line x1="256" y1="316" x2="256" y2="442" />
            </g>
            <circle className="circuit-node n1 circuit-glow" fill="#3B82F6" cx="256" cy="55" r="22" />
            <circle className="circuit-node n2 circuit-glow" fill="#3B82F6" cx="455" cy="256" r="22" />
            <circle className="circuit-node n3 circuit-glow" fill="#3B82F6" cx="256" cy="457" r="22" />
          </svg>
        </div>
      </div>
      {caption && <p className="mt-5 text-center text-[13px] text-[#6b6b6b]">{caption}</p>}
    </div>
  );
}
