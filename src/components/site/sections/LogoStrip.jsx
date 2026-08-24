import ScrollReveal from "../ScrollReveal";
import { wrap } from "../ui";

const clients = [
  "Executive Pro Home Buyers",
  "Taylor Made Property Solutions",
  "US Real Estate Wholesaler",
  "Executive Home Group",
  "Vista Property Solutions",
];

export default function LogoStrip() {
  return (
    <section className="relative py-10 sm:py-14">
      <div className={wrap}>
        <ScrollReveal>
          <p className="text-center text-[11px] font-semibold uppercase tracking-[0.3em] text-[#6b6b6b]">
            Trusted by real estate operators across the U.S.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-5 sm:gap-x-14">
            {clients.map((name) => (
              <span
                key={name}
                className="font-heading text-sm font-semibold uppercase tracking-wide text-white/35 transition-colors duration-300 hover:text-white/70 sm:text-base"
              >
                {name}
              </span>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
