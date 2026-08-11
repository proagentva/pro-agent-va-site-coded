import { Phone, Database, Globe, Megaphone, Bot } from "lucide-react";
import { motion } from "framer-motion";
import SectionLabel from "../SectionLabel";
import ScrollReveal from "../ScrollReveal";
import SplitReveal from "../SplitReveal";
import CinematicServiceSequence from "../cinematic/CinematicServiceSequence";
import { wrap } from "../ui";

/**
 * 🎬 SERVICE VIDEOS — To swap any service's footage, paste your cinematic
 * video URL into its `video` field below (and a still frame into `poster`).
 * Everything else — scroll-scrubbing, masked reveals, text stages — is wired
 * automatically. Base44 uploaded file URLs (range-request supported) scrub best.
 */
const services = [
  {
    num: "01",
    icon: Phone,
    tag: "Cold Calling",
    title: "Cold Calling & Lead Generation",
    intro:
      "Dedicated, trained callers work your lists daily — turning cold data into qualified, appointment-ready conversations.",
    steps: ["Prospecting", "Outreach Calls", "Qualifying", "Appointment Set", "Pipeline"],
    result: "More conversations. More appointments. A pipeline that never goes cold.",
    poster:
      "https://images.pexels.com/videos/7706953/aid-beautiful-business-call-7706953.jpeg?auto=compress&w=1260&h=750&dpr=1",
    video: "https://videos.pexels.com/video-files/7706953/7706953-uhd_2732_1440_25fps.mp4",
  },
  {
    num: "02",
    icon: Database,
    tag: "Data Services",
    title: "Data Services",
    intro:
      "Clean, accurate data is the foundation of every campaign. We source, verify, and organize the records that power your outreach.",
    steps: ["Property Data", "Collection", "Skip Tracing", "Cleaning", "CRM Records"],
    result: "Clean, accurate records that power every call, ad, and campaign.",
    poster:
      "https://images.pexels.com/videos/34129037/analyzing-artificial-intelligence-background-black-background-design-34129037.jpeg?auto=compress&w=1260&h=750&dpr=1",
    video: "https://videos.pexels.com/video-files/34129037/14471988_2560_1440_30fps.mp4",
  },
  {
    num: "03",
    icon: Globe,
    tag: "Web & SEO",
    title: "Web & SEO",
    intro:
      "A fast, credible web presence that ranks — turning search traffic into a steady stream of inbound leads.",
    steps: ["Design", "Pages Built", "Search Visibility", "Traffic", "Inbound Leads"],
    result: "A site that ranks — and turns searchers into leads on autopilot.",
    poster:
      "https://images.pexels.com/videos/13522186/coder-coding-computer-computer-software-13522186.jpeg?auto=compress&w=1260&h=750&dpr=1",
    video: "https://videos.pexels.com/video-files/13522186/13522186-uhd_2560_1440_25fps.mp4",
  },
  {
    num: "04",
    icon: Megaphone,
    tag: "PPC & Meta Ads",
    title: "PPC & Meta Ads",
    intro:
      "Targeted campaigns that generate qualified leads — reaching the right audience at the right time, every time.",
    steps: ["Campaign Build", "Launch", "Audience Targeting", "Clicks", "Conversions"],
    result: "Qualified leads at a predictable cost — scaled with data, not guesswork.",
    poster:
      "https://images.pexels.com/videos/7966582/achievement-business-computer-contemporary-7966582.jpeg?auto=compress&w=1260&h=750&dpr=1",
    video: "https://videos.pexels.com/video-files/7966582/7966582-uhd_2560_1440_25fps.mp4",
  },
  {
    num: "05",
    icon: Bot,
    tag: "AI Automations",
    title: "AI Automations",
    intro:
      "Smart automation that saves time and improves efficiency — streamlining repetitive tasks so your team can focus on closing.",
    steps: ["Lead In", "AI Processing", "Auto Follow-Up", "CRM Update", "Tasks Done"],
    result: "Leads nurtured, follow-ups sent, and tasks completed — automatically.",
    poster:
      "https://images.pexels.com/videos/29167798/3d-render-3d-rendering-abstract-animation-29167798.jpeg?auto=compress&w=1260&h=750&dpr=1",
    video: "https://videos.pexels.com/video-files/29167798/12595751_2560_1440_30fps.mp4",
  },
];

export default function ServiceDeepDives() {
  return (
    <section id="service-deep-dives" className="relative bg-black">
      {/* intro header */}
      <div className={`${wrap} relative py-28 sm:py-36`}>
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(55% 45% at 80% 12%, rgba(255,106,0,0.08), transparent 70%)" }}
        />
        <ScrollReveal>
          <SectionLabel>Service Deep-Dives</SectionLabel>
        </ScrollReveal>
        <SplitReveal
          as="h2"
          className="mt-6 max-w-4xl font-heading text-[clamp(2rem,5.5vw,3.75rem)] font-bold leading-[1.05] tracking-tight text-white"
          lines={[[{ t: "Every Function, " }, { t: "Engineered to Scale.", o: true }]]}
        />
        <ScrollReveal delay={0.1}>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#A0A0A0] sm:text-lg">
            Five specialist teams, one back-office engine. Scroll through each service to see exactly how the
            work gets done — and the result it delivers.
          </p>
        </ScrollReveal>
        <ScrollReveal delay={0.18}>
          <div className="mt-10 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-[11px] font-medium uppercase tracking-[0.25em] text-white/50">
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              className="inline-block"
            >
              ↓
            </motion.span>
            Scroll to explore
          </div>
        </ScrollReveal>
      </div>

      {/* continuous cinematic sequence */}
      <CinematicServiceSequence services={services} />
    </section>
  );
}