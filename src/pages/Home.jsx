import Nav from "@/components/site/Nav";
import SmoothScroll from "@/components/site/SmoothScroll";
import ScrollProgress from "@/components/site/ScrollProgress";
import LoadingScreen from "@/components/site/LoadingScreen";
import MouseGlow from "@/components/site/MouseGlow";
import Particles from "@/components/site/Particles";
import FloatingBlobs from "@/components/site/FloatingBlobs";
import CustomCursor from "@/components/site/CustomCursor";
import SectionDivider from "@/components/site/SectionDivider";
import Hero from "@/components/site/sections/Hero";
import Challenge from "@/components/site/sections/Challenge";
import Solution from "@/components/site/sections/Solution";
import WhoWeServe from "@/components/site/sections/WhoWeServe";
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
import Footer from "@/components/site/sections/Footer";

const NOISE =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>";

export default function Home() {
  return (
    <SmoothScroll>
      <LoadingScreen />
      <ScrollProgress />
      <div className="relative min-h-screen overflow-x-hidden bg-[#0A0A0A] text-white">
        <CustomCursor />
        <FloatingBlobs />
        <Particles />
        <MouseGlow />
        <div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-[1] opacity-[0.035] mix-blend-soft-light"
          style={{ backgroundImage: `url("${NOISE}")` }}
        />
        <Nav />
        <main className="relative z-[2]">
          <Hero />
          <SectionDivider />
          <Challenge />
          <SectionDivider />
          <Solution />
          <SectionDivider />
          <WhoWeServe />
          <SectionDivider />
          <WhatWeDo />
          <SectionDivider />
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
          <Footer />
        </main>
      </div>
    </SmoothScroll>
  );
}