import { ArrowRight } from "lucide-react";
import PageShell from "@/components/site/PageShell";
import SectionLabel from "@/components/site/SectionLabel";
import MagneticButton from "@/components/site/MagneticButton";
import { wrap, btnOrange } from "@/components/site/ui";
import usePageMeta from "@/hooks/usePageMeta";

const links = [
  { label: "Services", href: "/#services" },
  { label: "Pricing", href: "/pricing" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "About", href: "/about" },
];

export default function NotFound() {
  usePageMeta({
    title: "Page Not Found | Pro Agent VA Services",
    description: "This page doesn't exist. Explore Pro Agent VA's services, pricing and case studies, or book a discovery call.",
    path: "/404",
  });

  return (
    <PageShell>
      <section className="relative flex min-h-[80vh] items-center pt-36 pb-24">
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(55% 45% at 50% 20%, rgba(255,106,0,0.16), transparent 70%)" }}
        />
        <div className={`${wrap} relative text-center`}>
          <div className="flex justify-center">
            <SectionLabel>Error 404</SectionLabel>
          </div>
          <h1 className="mt-6 font-heading text-5xl font-bold tracking-tight text-white sm:text-7xl">
            This page <span className="text-[#FF6A00]">went cold.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#A0A0A0] sm:text-lg">
            The link may be old or mistyped. Your pipeline doesn't have to be — pick up from one of these.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                data-cursor
                className="rounded-full border border-white/10 px-5 py-2.5 text-sm font-medium text-white/80 transition-colors hover:border-[#FF6A00]/50 hover:text-[#FF6A00]"
              >
                {l.label}
              </a>
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <MagneticButton href="/#contact" className={btnOrange}>
              Schedule a Discovery Call
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </MagneticButton>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
