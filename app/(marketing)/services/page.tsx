import type { Metadata } from "next";
import { ServicesHero } from "@/components/sections/services/ServicesHero";
import { ServicesGrid } from "@/components/sections/services/ServicesGrid";
import { HomeCTA } from "@/components/sections/home/HomeCTA";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Thrivera delivers scalable, compliant, and technology-driven workforce solutions that help businesses hire faster, manage better, and grow confidently across India.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServicesGrid />
      <HomeCTA />
    </>
  );
}