import Flag from "./Flag";

export default function PhoneLink({ phone, className = "", showLabel = true }) {
  return (
    <a
      href={`tel:${phone.tel}`}
      data-cursor
      className={`inline-flex items-center gap-2 transition-colors hover:text-[#FF6A00] ${className}`}
      aria-label={`Call ${phone.label === "PAK" ? "Pakistan" : "US"}: ${phone.display}`}
    >
      <Flag country={phone.country} />
      {showLabel && <span className="text-xs font-semibold tracking-wider text-[#A0A0A0]">{phone.label}</span>}
      <span>{phone.display}</span>
    </a>
  );
}
