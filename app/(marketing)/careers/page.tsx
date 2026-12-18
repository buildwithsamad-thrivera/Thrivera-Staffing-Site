import type { Metadata } from "next";
import { CareerHero } from "@/components/sections/careers/CareerHero";
import { CareerPillars } from "@/components/sections/careers/CareerPillars";
import { CareersWorkspace } from "@/components/sections/careers/CareersWorkspace";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Explore open roles and grow your career with Thrivera Staffing Services — a people-first organization offering collaborative teams, continuous learning, and pan-India exposure.",
  alternates: { canonical: "/careers" },
  openGraph: {
    title: "Careers | Thrivera Staffing Services",
    description:
      "Browse open positions and apply online to join Thrivera's recruitment, payroll operations, HR support, and client delivery teams.",
    url: "/careers",
  },
  twitter: {
    card: "summary_large_image",
    title: "Careers | Thrivera Staffing Services",
    description:
      "Browse open positions and apply online to join Thrivera's recruitment, payroll operations, HR support, and client delivery teams.",
  },
};

export default function CareersPage() {
  return (
    <>
      <CareerHero />
      <CareerPillars />
      <CareersWorkspace />
    </>
  );
}
