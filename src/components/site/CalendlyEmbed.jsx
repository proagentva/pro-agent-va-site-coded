// Your live Calendly scheduling URL — change this to switch event types.
const CALENDLY_URL = "https://calendly.com/proagentva/30min";

export default function CalendlyEmbed({ className }) {
  if (!CALENDLY_URL) {
    return (
      <div
        className={`flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-[#0e0e0e] p-10 text-center ${className || ""}`}
        style={{ minHeight: 560 }}
      >
        <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#FF6A00]/15 text-[#FF6A00]">
          <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" stroke="currentColor" strokeWidth="1.6">
            <rect x="3" y="4" width="18" height="17" rx="2" />
            <path d="M3 9h18M8 2v4M16 2v4" />
          </svg>
        </div>
        <p className="font-heading text-lg font-semibold text-white">Your Calendly scheduler loads here</p>
        <p className="mt-2 max-w-sm text-sm text-[#A0A0A0]">
          Drop your scheduling link into the Calendly embed component and this panel becomes a live booking widget styled for the dark theme.
        </p>
      </div>
    );
  }

  const src = `${CALENDLY_URL}?embed_domain=${encodeURIComponent(
    typeof window !== "undefined" ? window.location.hostname : "proagentva.com"
  )}&embed_type=Inline&background_color=0a0a0a&primary_color=ff6a00`;

  return (
    <div
      className={`overflow-hidden rounded-2xl border border-white/10 bg-[#0e0e0e] ${className || ""}`}
      style={{ minWidth: 320, height: 700 }}
    >
      <iframe
        src={src}
        title="Schedule a discovery call"
        width="100%"
        height="100%"
        frameBorder="0"
        loading="lazy"
        style={{ display: "block", width: "100%", height: "100%", border: 0 }}
      />
    </div>
  );
}