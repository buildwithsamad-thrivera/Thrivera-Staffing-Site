import type { Metadata } from "next";
import { AboutHero } from "@/components/sections/about/AboutHero";
import { AboutStory } from "@/components/sections/about/AboutStory";
import { IndustriesServed } from "@/components/sections/about/IndustriesServed";
import { HomeCTA } from "@/components/sections/home/HomeCTA";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Founded in 2018 and headquartered in Gurugram with PAN-India delivery, Thrivera partners with enterprises to build agile, compliant, and technology-led workforces.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Us | Thrivera Staffing Services",
    description:
      "Founded in 2018 and headquartered in Gurugram with PAN-India delivery, Thrivera partners with enterprises to build agile, compliant workforces.",
    url: "/about",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | Thrivera Staffing Services",
    description:
      "Founded in 2018 and headquartered in Gurugram with PAN-India delivery, Thrivera partners with enterprises to build agile, compliant workforces.",
  },
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutStory />
      <IndustriesServed />
      <HomeCTA />
    </>
  );
}
