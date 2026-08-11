import { Globe, Phone } from "lucide-react";
import Logo from "../Logo";
import Parallax from "../Parallax";
import { wrap } from "../ui";

const links = [
  { label: "Services", href: "#services" },
  { label: "Who We Serve", href: "#who-we-serve" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-[#070707]">
      <Parallax speed={0.35} className="overflow-hidden">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="select-none font-heading text-[18vw] font-bold uppercase leading-[0.85] tracking-tighter text-white/[0.045] sm:text-[13vw]">
            Pro Agent VA
          </h2>
        </div>
      </Parallax>
      <div className={`${wrap} py-16`}>
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo variant="stacked" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-[#A0A0A0]">
              Growth support built for U.S. real estate professionals.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A0A0A0]">Quick Links</p>
            <ul className="mt-5 space-y-3">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} data-cursor className="text-sm text-white/80 transition-colors hover:text-[#FF6A00]">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A0A0A0]">Contact</p>
            <ul className="mt-5 space-y-3 text-sm text-white/80">
              <li>
                <a href="https://proagentva.com" data-cursor className="inline-flex items-center gap-2 transition-colors hover:text-[#FF6A00]">
                  <Globe className="h-4 w-4 text-[#FF6A00]" /> proagentva.com
                </a>
              </li>
              <li>
                <a href="tel:+923045991593" data-cursor className="inline-flex items-center gap-2 transition-colors hover:text-[#FF6A00]">
                  <Phone className="h-4 w-4 text-[#FF6A00]" /> +92-304-5991593
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-8">
          <p className="text-sm text-[#6b6b6b]">© 2026 Pro Agent VA Services. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}