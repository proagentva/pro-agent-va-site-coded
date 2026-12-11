import { useState } from "react";
import { Quote, Play, ArrowRight } from "lucide-react";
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
    quote:
      "Before ProAgent VA, me and my partner were in a constant bottleneck. It's much easier now. Shout out to Saif and ProAgent VA.",
  },
  {
    name: "Norman Taylor",
    company: "Taylor Made Property Solutions",
    videoId: "Tb2PbMV-I18",
    quote:
      "The communication is top notch, and the best part — they handle everything without me being there.",
  },
  {
    name: "Rebecca Garcia",
    company: "Executive Home Group, Coldwell Banker",
    videoId: "CwO6wLiohFU",
    quote:
      "Before working with Saif and ProAgent VA, we were struggling to stay consistent on social media and generate enough quality leads. Now we're getting a steady flow of leads directly into our CRM — many of those have turned into real opportunities and deals, all at a very low cost per lead.",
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
    name: "Simon Davey",
    role: "Vista Property Solutions",
    quote:
      "These guys are a blessing. They took over my systems and automated everything, which freed up my time to close more deals. More power to the ProAgent VA team.",
  },
];

function VideoTestimonial({ t, delay }) {
  const [playing, setPlaying] = useState(false);

  return (
    <ScrollReveal delay={delay}>
      <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6">
        <div className="relative mx-auto h-[300px] w-[168px] shrink-0 overflow-hidden rounded-[18px] border-2 border-[#FF6A00]/40 shadow-[0_0_30px_rgba(255,106,0,0.25)]">
          {playing ? (
            <iframe
              src={`https://www.youtube.com/embed/${t.videoId}?autoplay=1&rel=0`}
              title={`${t.name} video testimonial`}
              className="h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              aria-label={`Play ${t.name}'s video testimonial`}
              data-cursor
              className="group block h-full w-full"
            >
              <img
                src={`https://img.youtube.com/vi/${t.videoId}/hqdefault.jpg`}
                alt={`${t.name} video testimonial thumbnail`}
                className="h-full w-full object-cover object-top"
                draggable={false}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/20" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-[#FF6A00]/90 shadow-[0_0_20px_rgba(255,106,0,0.6)] transition-transform group-hover:scale-110">
                  <Play className="h-5 w-5 translate-x-0.5 fill-white text-white" strokeWidth={0} />
                </span>
              </div>
            </button>
          )}
        </div>
        <div className="mt-6 flex flex-1 flex-col text-center">
          <Quote className="mx-auto h-6 w-6 text-[#FF6A00]" strokeWidth={1.5} />
          <p className="mt-3 text-sm leading-relaxed text-white">"{t.quote}"</p>
          <div className="mt-4">
            <p className="text-sm font-semibold text-[#FF8A3D]">{t.name}</p>
            <p className="text-xs text-[#808080]">{t.company}</p>
          </div>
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

        <div className="mt-14 grid gap-6 sm:mt-16 md:grid-cols-3">
          {videoTestimonials.map((t, i) => (
            <VideoTestimonial key={t.name} t={t} delay={i * 0.1} />
          ))}
        </div>

        <div className="mt-14 grid gap-6 sm:mt-16 sm:grid-cols-2 sm:max-w-2xl sm:mx-auto">
          {writtenTestimonials.map((t, i) => (
            <GlowCard key={t.name} delay={i * 0.1}>
              <Quote className="h-6 w-6 text-[#FF6A00]/70" strokeWidth={1.5} />
              <p className="mt-4 text-sm leading-relaxed text-white">"{t.quote}"</p>
              <p className="mt-5 text-sm font-semibold text-white">{t.name}</p>
              <p className="text-xs text-[#A0A0A0]">{t.role}</p>
            </GlowCard>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <a
            href="/case-studies"
            data-cursor
            className="group inline-flex items-center gap-2 rounded-full border border-[#FF6A00]/40 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#FF6A00]/10"
          >
            See the results in our case studies
            <ArrowRight className="h-4 w-4 text-[#FF6A00] transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
