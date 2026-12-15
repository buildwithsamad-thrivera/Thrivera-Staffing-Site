import type { Metadata } from "next";
import { AboutHero } from "@/components/sections/about/AboutHero";
import { AboutStory } from "@/components/sections/about/AboutStory";
import { IndustriesServed } from "@/components/sections/about/IndustriesServed";
import { TeamSection } from "@/components/sections/about/TeamSection";
import { HomeCTA } from "@/components/sections/home/HomeCTA";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Thrivera is a workforce solutions and HR services company established in 2018, helping organizations build agile, compliant, and high-performing workforces across India.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutStory />
      <IndustriesServed />
      {/* <TeamSection /> */}
      <HomeCTA />
    </>
  );
}