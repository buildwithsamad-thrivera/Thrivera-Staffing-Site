import type { Metadata } from "next";
import { ServicesHero } from "@/components/sections/services/ServicesHero";
import { ServicesGrid } from "@/components/sections/services/ServicesGrid";
import { HomeCTA } from "@/components/sections/home/HomeCTA";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Thrivera's end-to-end workforce solutions: contract staffing, permanent hiring, payroll & statutory compliance, RPO, digital HRMS, and labour law advisory.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Services | Thrivera Staffing Services",
    description:
      "End-to-end workforce staffing, permanent hiring, payroll & statutory compliance, RPO, digital HRMS, and labour law advisory across India.",
    url: "/services",
  },
  twitter: {
    card: "summary_large_image",
    title: "Services | Thrivera Staffing Services",
    description:
      "End-to-end workforce staffing, permanent hiring, payroll & statutory compliance, RPO, digital HRMS, and labour law advisory across India.",
  },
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
