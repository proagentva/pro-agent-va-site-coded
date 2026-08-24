import { Quote, Play } from "lucide-react";
import SectionLabel from "../SectionLabel";
import ScrollReveal from "../ScrollReveal";
import SplitReveal from "../SplitReveal";
import GlowCard from "../GlowCard";
import Parallax from "../Parallax";
import { wrap } from "../ui";

const videoTestimonials = [
  {
    name: "Ryan Byrd",
    company: "Executive Pro Home Buyers",
    videoId: "RoUD_lPQTaY",
    url: "https://youtube.com/shorts/RoUD_lPQTaY",
    quote:
      "Before ProAgent VA, me and my partner were in a constant bottleneck. It's much easier now. Shout out to Saif and ProAgent VA.",
  },
  {
    name: "Norman Taylor",
    company: "Taylor Made Property Solutions",
    videoId: "Tb2PbMV-I18",
    url: "https://youtube.com/shorts/Tb2PbMV-I18",
    quote:
      "The communication is top notch, and the best part — they handle everything without me being there.",
  },
];

const writtenTestimonials = [
  {
    name: "Joseph Tipa",
    role: "US Real Estate Wholesaler",
    quote:
      "Saif and his team are rockstars. I started out as a total newbie in this industry — back then it was just me and Saif. Now we're a team of six, closing deals every month.",
  },
  {
    name: "Rebecca Garcia",
    role: "Executive Home Group",
    quote:
      "My back-office tasks were a mess. We started with one small project together, and now I honestly can't imagine running my business without ProAgent VA.",
  },
  {
    name: "Simon Davey",
    role: "Vista Property Solutions",
    quote:
      "These guys are a blessing. They took over my systems and automated everything, which freed up my time to close more deals. More power to the ProAgent VA team.",
  },
];

function VideoTestimonial({ t, delay, reverse }) {
  return (
    <ScrollReveal delay={delay}>
      <div
        className={`flex flex-col items-center gap-8 sm:flex-row sm:items-center ${
          reverse ? "sm:flex-row-reverse" : ""
        }`}
      >
        <a
          href={t.url}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor
          aria-label={`Watch ${t.name}'s video testimonial on YouTube`}
          className="shrink-0"
        >
          <div className="animate-float-drift-2 relative h-[300px] w-[168px] overflow-hidden rounded-[24px] border-2 border-[#FF6A00]/40 shadow-[0_0_30px_rgba(255,106,0,0.25)] sm:h-[340px] sm:w-[190px]">
            <img
              src={`https://img.youtube.com/vi/${t.videoId}/hqdefault.jpg`}
              alt={`${t.name} video testimonial thumbnail`}
              className="h-full w-full object-cover"
              draggable={false}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/20" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-[#FF6A00]/90 shadow-[0_0_20px_rgba(255,106,0,0.6)]">
                <Play className="h-5 w-5 translate-x-0.5 fill-white text-white" strokeWidth={0} />
              </span>
            </div>
          </div>
        </a>
        <div className="max-w-sm text-center sm:text-left">
          <Quote className="mx-auto h-8 w-8 text-[#FF6A00]" strokeWidth={1.5} />
          <p className="mt-3 font-heading text-lg font-medium leading-snug text-white sm:text-xl">
            "{t.quote}"
          </p>
          <p className="mt-4 text-sm font-semibold text-[#FF8A3D]">{t.name}</p>
          <p className="text-xs text-[#808080]">{t.company}</p>
        </div>
      </div>
    </ScrollReveal>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative overflow-hidden py-28 sm:py-36">
      <Parallax speed={0.14} className="pointer-events-none absolute inset-0">
        <div
          className="absolute left-1/2 top-[-12%] h-[420px] w-[820px] -translate-x-1/2 rounded-full opacity-70"
          style={{ background: "radial-gradient(closest-side, rgba(255,106,0,0.16), transparent)" }}
        />
        <div
          className="absolute bottom-[-18%] right-[-6%] h-[360px] w-[640px] rounded-full opacity-60"
          style={{ background: "radial-gradient(closest-side, rgba(255,138,61,0.12), transparent)" }}
        />
      </Parallax>
      <Parallax speed={-0.08} className="pointer-events-none absolute inset-0">
        <span className="absolute left-[-2%] top-[8%] select-none font-heading text-[28vw] font-bold leading-none text-white/[0.025] sm:text-[22vw]">
          "
        </span>
        <span className="absolute right-[-1%] bottom-[4%] select-none font-heading text-[28vw] font-bold leading-none text-white/[0.025] sm:text-[22vw]">
          "
        </span>
      </Parallax>

      <div className={`${wrap} relative`}>
        <ScrollReveal>
          <SectionLabel>Client Success Stories</SectionLabel>
        </ScrollReveal>
        <SplitReveal
          as="h2"
          className="mt-6 max-w-4xl font-heading text-[clamp(2rem,5.5vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-white"
          lines={[[{ t: "Trusted by " }, { t: "Real Estate Operators", o: true }], [{ t: "Who Close More Deals" }]]}
        />

        <div className="mt-16 space-y-16 sm:mt-20 sm:space-y-24">
          {videoTestimonials.map((t, i) => (
            <VideoTestimonial key={t.name} t={t} delay={i * 0.1} reverse={i % 2 === 1} />
          ))}
        </div>

        <div className="mt-20 grid gap-6 sm:mt-24 md:grid-cols-3">
          {writtenTestimonials.map((t, i) => (
            <GlowCard key={t.name} delay={i * 0.1}>
              <Quote className="h-6 w-6 text-[#FF6A00]/70" strokeWidth={1.5} />
              <p className="mt-4 text-sm leading-relaxed text-white">"{t.quote}"</p>
              <p className="mt-5 text-sm font-semibold text-white">{t.name}</p>
              <p className="text-xs text-[#A0A0A0]">{t.role}</p>
            </GlowCard>
          ))}
        </div>
      </div>
    </section>
  );
}
