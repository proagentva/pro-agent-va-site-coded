import LogoMark from "./LogoMark";

const LOGO_STACKED =
  "https://media.base44.com/images/public/6a736b2c04eac33792459149/6ea7ae73c_ProAgentVA-Logo6.png";

export default function Logo({ variant = "nav", className }) {
  if (variant === "stacked") {
    return (
      <a
        href="#home"
        data-cursor
        className={`inline-flex items-center ${className || ""}`}
        aria-label="Pro Agent VA Services — home"
      >
        <img
          src={LOGO_STACKED}
          alt="Pro Agent VA Services"
          draggable={false}
          className="h-24 w-auto object-contain sm:h-28"
          style={{ mixBlendMode: "screen" }}
        />
      </a>
    );
  }

  // Nav lockup: real transparent icon + crisp brand text
  return (
    <a
      href="#home"
      data-cursor
      className={`group inline-flex items-center gap-1 ${className || ""}`}
      aria-label="Pro Agent VA Services — home"
    >
      <LogoMark className="h-14 w-14 transition-transform duration-300 ease-out group-hover:scale-110 group-hover:-rotate-3 sm:h-16 sm:w-16" />
      <span className="-ml-2 flex flex-col leading-none">
        <span className="font-heading text-[17px] font-bold uppercase leading-none tracking-tight text-white sm:text-[18px]">
          PRO AGENT
        </span>
        <span className="mt-1 font-heading text-[10px] font-bold uppercase leading-none tracking-[0.2em] text-[#3b82f6] sm:text-[11px]">
          VA SERVICES
        </span>
      </span>
    </a>
  );
}