import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";
import { Accordion, type AccordionItem } from "@/components/ui/Accordion";
import { Icon } from "@/components/icons";

const FAQS: AccordionItem[] = [
  {
    q: "What workforce solutions does Thrivera provide?",
    a: "Thrivera offers end-to-end workforce solutions including Staffing Solutions, Permanent Hiring, Payroll & Statutory Compliance, RPO & Workforce Outsourcing, and Digital HR Solutions — designed to support your full workforce lifecycle across India.",
  },
  {
    q: "Do you provide PAN-India staffing support?",
    a: "Yes. We support workforce deployment across multiple states and cities in India, backed by our centralized compliance framework and regional recruiting teams. All engagements are managed centrally to ensure consistency, compliance, and quality across locations.",
  },
  {
    q: "How do you ensure statutory and labor law compliance?",
    a: "We operate a centralized compliance department supported by a panel of legal advisors. All engagements cover CLRA, EPF, ESIC, Minimum Wages, Bonus, and Payment of Wages, with monthly internal audits and quarterly independent risk reviews.",
  },
  {
    q: "Can Thrivera manage bulk or seasonal workforce requirements?",
    a: "Yes. Our staffing model is built for scale — we regularly deploy workforces from 100 to 2,000+ people for bulk, seasonal, and project-based requirements across multiple states and verticals.",
  },
  {
    q: "Do you offer technology-driven HR solutions?",
    a: "Yes, we provide digital onboarding and in-house HRMS solutions to manage attendance, payroll, compliance, and employee lifecycle with better visibility and control.",
  },
  {
    q: "How can we get started with Thrivera?",
    a: "Simply reach out via our contact form, email info@thrivera.in, or call +91 0124 5180939. Our team will schedule a discovery call, understand your requirement, and share a tailored proposal within 48 hours.",
  },
];

export function FAQSection() {
  return (
    <section id="faq" className="bg-surface-page py-20 md:py-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Kicker index="05" label="FAQs" />
            <h2 className="mt-5 text-[1.875rem] font-normal leading-[1.2] tracking-[-0.02em] text-ink md:text-[2.25rem]">
              Frequently asked{" "}
              <span className="font-semibold text-navy-900">questions.</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted">
              Everything you need to know about working with Thrivera. Still curious? We&apos;re
              one call away.
            </p>
            <a
              href="mailto:info@thrivera.in"
              className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-teal-700 transition-colors hover:text-navy-900"
            >
              Ask us directly
              <Icon.ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          <div className="lg:col-span-8">
            <Accordion items={FAQS} defaultOpen={0} />
          </div>
        </div>
      </Container>
    </section>
  );
}
