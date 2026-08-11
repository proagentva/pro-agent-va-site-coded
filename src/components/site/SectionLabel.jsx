export default function SectionLabel({ children, className }) {
  return (
    <span className={`inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-[#FF6A00] ${className || ""}`}>
      <span className="h-px w-8 bg-[#FF6A00]/60" />
      {children}
    </span>
  );
}