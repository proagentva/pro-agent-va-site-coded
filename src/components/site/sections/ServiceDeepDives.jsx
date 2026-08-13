import { Phone, Database, Globe, Megaphone, Bot } from "lucide-react";
import { motion } from "framer-motion";
import ScrollReveal from "../ScrollReveal";
import SplitReveal from "../SplitReveal";
import CinematicServiceSequence from "../cinematic/CinematicServiceSequence";
import { wrap } from "../ui";

/**
 * Service data — exact names, descriptions, and capabilities per spec.
 * Videos and posters are cinematic stock footage from Pexels.
 * To swap any service's footage, paste your video URL into its `video` field
 * (and a still frame into `poster`). Everything else is wired automatically.
 */
const services = [
  {
    num: "01",
    icon: Phone,
    tag: "Lead Generation",
    title: "Lead Generation & Cold Calling",
    shortName: "Cold Calling",
    navLabel: "Lead Gen",
    description:
      "Turn targeted data into real conversations. Our team handles prospecting, cold calling, lead qualification, appointment setting, and outbound execution built around your market.",
    steps: ["Prospecting", "Cold Calling", "Lead Qualification", "Appointment Setting", "Pipeline Entry"],
    result: "More conversations. More appointments. A pipeline that never goes cold.",
    poster:
      "https://images.pexels.com/photos/8867208/pexels-photo-8867208.jpeg?auto=compress&w=1260&h=750&dpr=1",
    video: "https://videos.pexels.com/video-files/7706953/7706953-uhd_2732_1440_25fps.mp4",
  },
  {
    num: "02",
    icon: Database,
    tag: "Data Management",
    title: "Data Management",
    shortName: "Data",
    navLabel: "Data",
    description:
      "Build a cleaner, more accurate data foundation with list building, data management, skip tracing, cleaning, organization, and CRM support.",
    steps: ["Property Data", "List Building", "Skip Tracing", "Data Cleaning", "CRM Records"],
    result: "Clean, accurate records that power every call, ad, and campaign.",
    poster:
      "https://images.pexels.com/photos/27141316/pexels-photo-27141316.jpeg?auto=compress&w=1260&h=750&dpr=1",
    video: "https://videos.pexels.com/video-files/34129037/14471988_2560_1440_30fps.mp4",
  },
  {
    num: "03",
    icon: Globe,
    tag: "Web & SEO",
    title: "Web & SEO",
    shortName: "Web & SEO",
    navLabel: "Web & SEO",
    description:
      "Build a stronger digital presence with modern websites, search optimization, conversion-focused experiences, and long-term organic visibility.",
    steps: ["Concept", "Website Build", "Search Optimization", "Traffic Growth", "Inbound Leads"],
    result: "A site that ranks — and turns searchers into leads on autopilot.",
    poster:
      "https://images.pexels.com/photos/574069/pexels-photo-574069.jpeg?auto=compress&w=1260&h=750&dpr=1",
    video: "https://videos.pexels.com/video-files/13522186/13522186-uhd_2560_1440_25fps.mp4",
  },
  {
    num: "04",
    icon: Megaphone,
    tag: "Meta & PPC Ads",
    title: "Meta & PPC Ads",
    shortName: "Ads",
    navLabel: "Meta + PPC",
    description:
      "Turn paid traffic into measurable opportunities with targeted Meta and PPC campaigns, creative testing, optimization, and performance tracking.",
    steps: ["Campaign Strategy", "Audience Targeting", "Ad Creative", "Launch", "Optimization"],
    result: "Qualified leads at a predictable cost — scaled with data, not guesswork.",
    poster:
      "https://images.pexels.com/photos/12969403/pexels-photo-12969403.jpeg?auto=compress&w=1260&h=750&dpr=1",
    video: "https://videos.pexels.com/video-files/7966582/7966582-uhd_2560_1440_25fps.mp4",
  },
  {
    num: "05",
    icon: Bot,
    tag: "Automations",
    title: "Automations",
    shortName: "Automations",
    navLabel: "Automations",
    description:
      "Connect your systems and remove repetitive work with CRM workflows, AI-powered follow-up, lead routing, notifications, task automation, and intelligent processes.",
    steps: ["Lead In", "AI Recognition", "Workflow Trigger", "Auto Follow-Up", "CRM Update"],
    result: "Leads nurtured, follow-ups sent, and tasks completed — automatically.",
    poster:
      "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&w=1260&h=750&dpr=1",
    video: "https://videos.pexels.com/video-files/29167798/12595751_2560_1440_30fps.mp4",
  },
];

export default function ServiceDeepDives() {
  return (
    <section id="service-deep-dives" className="relative bg-black">
      {/* intro header — "FIVE FUNCTIONS. ONE GROWTH ENGINE." */}
      <div className={`${wrap} relative py-28 sm:py-36`}>
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(55% 45% at 80% 12%, rgba(255,106,0,0.08), transparent 70%)" }}
        />
        <ScrollReveal>
          <span className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-[#FF6A00]">
            <span className="h-px w-8 bg-[#FF6A00]/60" />
            The Services
          </span>
        </ScrollReveal>
        <SplitReveal
          as="h2"
          className="mt-6 max-w-5xl font-heading text-[clamp(2.5rem,9vw,7rem)] font-bold leading-[0.92] tracking-tight text-white"
          lines={[[{ t: "Five " }, { t: "Functions.", o: true }], [{ t: "One " }, { t: "Growth Engine.", o: true }]]}
        />
        <ScrollReveal delay={0.15}>
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-[#A0A0A0] sm:text-lg">
            Five specialist teams, one back-office engine. Scroll through each service to
            experience exactly how the work gets done — and the result it delivers.
          </p>
        </ScrollReveal>
        <ScrollReveal delay={0.25}>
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
