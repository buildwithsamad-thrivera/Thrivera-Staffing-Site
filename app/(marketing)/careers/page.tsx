import type { Metadata } from "next";
import { CareerHero } from "@/components/sections/careers/CareerHero";
import { CareerPillars } from "@/components/sections/careers/CareerPillars";
import { ApplySection } from "@/components/sections/careers/ApplySection";

export const metadata: Metadata = {
  title: "Career",
  description:
    "Grow your career with Thrivera — a people-first organization offering a collaborative work environment, continuous learning opportunities, and exposure to diverse industries.",
};

export default function CareersPage() {
  return (
    <>
      <CareerHero />
      <CareerPillars />
      <ApplySection />
    </>
  );
}