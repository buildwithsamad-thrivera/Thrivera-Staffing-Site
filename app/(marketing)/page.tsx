import type { Metadata } from "next";
import { Hero } from "@/components/sections/home/Hero";
import { TrustBand } from "@/components/sections/home/TrustBand";
import { AboutSection } from "@/components/sections/home/AboutSection";
import { ServicesSection } from "@/components/sections/home/ServicesSection";
import { CaseStudies } from "@/components/sections/home/CaseStudies";
import { HomeCTA } from "@/components/sections/home/HomeCTA";
import { TestimonialsSection } from "@/components/sections/home/TestimonialsSection";
import { FAQSection } from "@/components/sections/home/FAQSection";
import { buildFaqJsonLd, JsonLd } from "@/components/seo/JsonLd";
import { siteConfig } from "@/lib/config/site";
import { HOME_FAQS } from "@/lib/faqs";

export const metadata: Metadata = {
  title: {
    absolute: `${siteConfig.name} — Enterprise Workforce & Compliance Partner`,
  },
  description:
    "PAN-India workforce staffing, permanent hiring, payroll management, RPO, and audit-ready statutory governance for Indian and MNC enterprises since 2018.",
  alternates: { canonical: "/" },
  openGraph: {
    title: `${siteConfig.name} — Enterprise Workforce & Compliance Partner`,
    description:
      "PAN-India workforce staffing, permanent hiring, payroll management, RPO, and audit-ready statutory governance for Indian and MNC enterprises since 2018.",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — Enterprise Workforce & Compliance Partner`,
    description:
      "PAN-India workforce staffing, permanent hiring, payroll management, RPO, and audit-ready statutory governance for Indian and MNC enterprises since 2018.",
  },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={buildFaqJsonLd(HOME_FAQS)} />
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
