import { Hero } from "@/components/sections/home/Hero";
import { TrustBand } from "@/components/sections/home/TrustBand";
import { AboutSection } from "@/components/sections/home/AboutSection";
import { ServicesSection } from "@/components/sections/home/ServicesSection";
import { CaseStudies } from "@/components/sections/home/CaseStudies";
import { HomeCTA } from "@/components/sections/home/HomeCTA";
import { TestimonialsSection } from "@/components/sections/home/TestimonialsSection";
import { FAQSection } from "@/components/sections/home/FAQSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBand />
      <AboutSection />
      <ServicesSection />
      <CaseStudies />
      <HomeCTA />
      <TestimonialsSection />
      <FAQSection />
    </>
  );
}