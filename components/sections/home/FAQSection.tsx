"use client";
import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";

const FAQS = [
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
    a: "Simply reach out via our contact form, email info@thrivera.in, or call +91 00000 00000. Our team will schedule a discovery call, understand your requirement, and share a tailored proposal within 48 hours.",
  },
];

export function FAQSection() {
  const [open, setOpen] = useState(0);

  return (
    <section className="border-t border-navy-900/10 bg-white py-20 md:py-28">
      <Container>
        <div className="grid gap-16 lg:grid-cols-12">
          {/* Left — heading */}
          <div className="lg:col-span-4">
            <Kicker index="05" label="FAQs" />
            <h2 className="mt-5 text-3xl font-black leading-[1.1] tracking-tight text-navy-900 md:text-4xl">
              Frequently asked questions.
            </h2>
            <p className="mt-5 text-sm text-navy-900/60">
              Everything you need to know about working with Thrivera. Still curious? We&apos;re
              one call away.
            </p>
            <a
              href="mailto:info@thrivera.in"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:text-brand-800"
            >
              Ask us directly →
            </a>
          </div>

          {/* Right — accordion */}
          <div className="lg:col-span-8">
            {FAQS.map((f, i) => {
              const isOpen = open === i;
              return (
                <div
                  key={f.q}
                  className="border-b border-navy-900/10 last:border-b-0"
                >
                  <button
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="flex w-full items-start justify-between gap-6 py-5 text-left"
                  >
                    <span className="flex items-start gap-4">
                      <span className="tabular mt-1 text-xs font-bold text-accent-500">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="text-base font-semibold text-navy-900 md:text-lg">
                        {f.q}
                      </span>
                    </span>
                    <span
                      className={`mt-1 grid h-7 w-7 flex-shrink-0 place-items-center rounded-full transition-all ${
                        isOpen
                          ? "rotate-45 bg-navy-900 text-white"
                          : "bg-navy-900/5 text-navy-900/60"
                      }`}
                    >
                      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </span>
                  </button>
                  <div
                    className="grid transition-[grid-template-rows] duration-300 ease-out"
                    style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                  >
                    <div className="overflow-hidden">
                      <p className="pl-9 pr-4 pb-6 text-sm leading-relaxed text-navy-900/70">
                        {f.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}