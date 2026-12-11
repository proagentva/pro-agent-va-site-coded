import { useEffect, useRef, useState } from "react";
import { Menu, X, ArrowRight, ChevronDown } from "lucide-react";
import Logo from "./Logo";
import MagneticButton from "./MagneticButton";
import PhoneLink from "./PhoneLink";
import { btnOrange } from "./ui";
import { SERVICES, US_PHONE } from "@/lib/contact";

const links = [
  { label: "Who We Serve", href: "/#who-we-serve" },
  { label: "Pricing", href: "/pricing" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/#contact" },
];

const linkClass =
  "text-[13px] font-medium text-[#A0A0A0] transition-colors duration-300 hover:text-white xl:text-sm";

function ServicesMenu() {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef(null);
  const show = () => {
    clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const hide = () => {
    closeTimer.current = setTimeout(() => setOpen(false), 120);
  };

  return (
    <div className="relative" onMouseEnter={show} onMouseLeave={hide} onFocus={show} onBlur={hide}>
      <a href="/#services" data-cursor aria-haspopup="true" aria-expanded={open} className={`inline-flex items-center gap-1 ${linkClass}`}>
        Services
        <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`} />
      </a>
      {open && (
        <div className="absolute left-1/2 top-full w-72 -translate-x-1/2 pt-4">
          <div className="rounded-2xl border border-white/10 bg-[#0e0e0e]/95 p-2 shadow-2xl backdrop-blur-xl">
            {SERVICES.map((s) => (
              <a
                key={s.href}
                href={s.href}
                data-cursor
                className="block rounded-xl px-4 py-2.5 text-sm text-white/80 transition-colors hover:bg-white/5 hover:text-[#FF6A00]"
              >
                {s.label}
              </a>
            ))}
            <a
              href="/#services"
              className="mt-1 block border-t border-white/10 px-4 pb-1.5 pt-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#A0A0A0] hover:text-white"
            >
              All services overview
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "border-b border-white/10 bg-[#0A0A0A]/80 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <Logo />

        <nav className="hidden items-center gap-6 lg:flex xl:gap-8" aria-label="Main">
          <ServicesMenu />
          {links.map((l) => (
            <a key={l.href} href={l.href} data-cursor className={linkClass}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <PhoneLink phone={US_PHONE} showLabel={false} className="hidden text-sm font-medium text-white/85 xl:inline-flex" />
          <MagneticButton href="/#contact" className={btnOrange}>
            Schedule a Discovery Call
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </MagneticButton>
        </div>

        <button
          className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 text-white lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="max-h-[calc(100vh-72px)] overflow-y-auto border-t border-white/10 bg-[#0A0A0A]/95 px-5 py-6 backdrop-blur-xl lg:hidden">
          <div className="flex flex-col gap-1">
            <p className="px-3 pb-1 pt-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#6b6b6b]">Services</p>
            {SERVICES.map((s) => (
              <a
                key={s.href}
                href={s.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-base font-medium text-[#A0A0A0] transition-colors hover:bg-white/5 hover:text-white"
              >
                {s.label}
              </a>
            ))}
            <div className="my-2 border-t border-white/10" />
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-base font-medium text-[#A0A0A0] transition-colors hover:bg-white/5 hover:text-white"
              >
                {l.label}
              </a>
            ))}
            <PhoneLink phone={US_PHONE} className="mt-2 px-3 py-3 text-base font-medium text-white" />
            <a href="/#contact" onClick={() => setOpen(false)} className={`mt-3 ${btnOrange}`}>
              Schedule a Discovery Call
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
