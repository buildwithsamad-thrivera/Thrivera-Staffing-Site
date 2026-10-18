import type { Metadata } from "next";
import { ContactHero } from "@/components/sections/contact/ContactHero";
import { ContactMain } from "@/components/sections/contact/ContactMain";
import { OfficeCards } from "@/components/sections/contact/OfficeCards";
import { CareersBand } from "@/components/sections/contact/CareersBand";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Talk to Thrivera's workforce experts. Tell us about your hiring, payroll, or compliance challenge — we'll respond within 48 hours with a clear, no-obligation proposal.",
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