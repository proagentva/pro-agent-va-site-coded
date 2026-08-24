import SectionLabel from "./SectionLabel";
import ScrollReveal from "./ScrollReveal";
import { wrap } from "./ui";

export default function LegalLayout({ label, title, updated, children }) {
  return (
    <section className="relative py-40 sm:py-48">
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(55% 40% at 50% 0%, rgba(255,106,0,0.08), transparent 70%)" }}
      />
      <div className={`${wrap} relative max-w-3xl`}>
        <ScrollReveal>
          <SectionLabel>{label}</SectionLabel>
          <h1 className="mt-6 font-heading text-4xl font-bold tracking-tight text-white sm:text-5xl">{title}</h1>
          <p className="mt-4 text-sm text-[#6b6b6b]">Last updated: {updated}</p>
        </ScrollReveal>

        <div className="prose-legal mt-14 space-y-10">{children}</div>
      </div>
    </section>
  );
}

export function LegalSection({ heading, children }) {
  return (
    <div>
      <h2 className="font-heading text-xl font-bold text-white sm:text-2xl">{heading}</h2>
      <div className="mt-4 space-y-4 text-sm leading-relaxed text-[#A0A0A0] sm:text-base">{children}</div>
    </div>
  );
}

export function LegalList({ items }) {
  return (
    <ul className="list-disc space-y-2 pl-5 marker:text-[#FF6A00]">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
