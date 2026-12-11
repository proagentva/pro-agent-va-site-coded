import PageShell from "@/components/site/PageShell";
import SectionDivider from "@/components/site/SectionDivider";
import Hero from "@/components/site/sections/Hero";
import LogoStrip from "@/components/site/sections/LogoStrip";
import Challenge from "@/components/site/sections/Challenge";
import Solution from "@/components/site/sections/Solution";
import WhoWeServe from "@/components/site/sections/WhoWeServe";
import WhoNotFor from "@/components/site/sections/WhoNotFor";
import WhatWeDo from "@/components/site/sections/WhatWeDo";
import ServiceDeepDives from "@/components/site/sections/ServiceDeepDives";
import MarqueeSection from "@/components/site/sections/MarqueeSection";
import WhyUs from "@/components/site/sections/WhyUs";
import Testimonials from "@/components/site/sections/Testimonials";
import Impact from "@/components/site/sections/Impact";
import HowItWorks from "@/components/site/sections/HowItWorks";
import Team from "@/components/site/sections/Team";
import Pricing from "@/components/site/sections/Pricing";
import ContactSection from "@/components/site/sections/ContactSection";
import FinalCTA from "@/components/site/sections/FinalCTA";
import usePageMeta from "@/hooks/usePageMeta";

export default function Home() {
  usePageMeta({
    title: "Real Estate Virtual Assistants & Growth Team | Pro Agent VA Services",
    description:
      "Cold calling, data services, web & SEO, paid ads, and AI automation — the back-office engine that lets agents, investors, and wholesalers focus on closing deals.",
    path: "/",
  });

  return (
    <PageShell>
      <Hero />
      <LogoStrip />
      <SectionDivider />
      <Challenge />
      <SectionDivider />
      <Solution />
      <SectionDivider />
      <WhoWeServe />
      <WhoNotFor />
      <SectionDivider />
      <WhatWeDo />
      <ServiceDeepDives />
      <MarqueeSection />
      <WhyUs />
      <SectionDivider />
      <Testimonials />
      <SectionDivider />
      <Impact />
      <SectionDivider />
      <HowItWorks />
      <SectionDivider />
      <Team />
      <SectionDivider />
      <Pricing />
      <SectionDivider />
      <ContactSection />
      <SectionDivider />
      <FinalCTA />
    </PageShell>
  );
}
