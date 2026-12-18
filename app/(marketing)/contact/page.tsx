import type { Metadata } from "next";
import { ContactHero } from "@/components/sections/contact/ContactHero";
import { ContactMain } from "@/components/sections/contact/ContactMain";
import { OfficeCards } from "@/components/sections/contact/OfficeCards";
import { CareersBand } from "@/components/sections/contact/CareersBand";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Talk to Thrivera's workforce experts at our Gurugram HQ (DLF Corporate Greens) or via WhatsApp and email. We respond within 48 hours with a tailored proposal.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Us | Thrivera Staffing Services",
    description:
      "Reach Thrivera Staffing Services in Gurugram or pan-India for staffing, permanent hiring, payroll operations, and statutory documentation inquiries.",
    url: "/contact",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | Thrivera Staffing Services",
    description:
      "Reach Thrivera Staffing Services in Gurugram or pan-India for staffing, permanent hiring, payroll operations, and statutory documentation inquiries.",
  },
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactMain />
      <OfficeCards />
      <CareersBand />
    </>
  );
}
