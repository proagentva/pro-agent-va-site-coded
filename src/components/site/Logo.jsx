import LogoMark from "./LogoMark";

import logoStacked from "@/assets/brand/logo-stacked-white.webp";

export default function Logo({ variant = "nav", className }) {
  if (variant === "stacked") {
    return (
      <a
        href="/"
        data-cursor
        className={`inline-flex items-center ${className || ""}`}
        aria-label="Pro Agent VA Services — home"
      >
        <img
          src={logoStacked}
          alt="Pro Agent VA Services"
          draggable={false}
          className="h-24 w-auto object-contain sm:h-28"
        />
      </a>
    );
  }

  // Nav lockup: real transparent icon + crisp brand text
  return (
    <a
      href="/"
      data-cursor
      className={`group inline-flex items-center gap-2.5 ${className || ""}`}
      aria-label="Pro Agent VA Services — home"
    >
      <LogoMark className="h-10 w-10 transition-transform duration-300 ease-out group-hover:scale-110 group-hover:-rotate-3 sm:h-11 sm:w-11" />
      <span className="flex flex-col leading-none">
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