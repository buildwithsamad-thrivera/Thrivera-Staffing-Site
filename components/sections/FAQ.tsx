"use client";
import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/icons";
import { FAQS } from "@/lib/data";

export function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section className="relative bg-white py-24">
      <Container>
        <SectionHeading
          eyebrow="Questions"
          title="Answers, quickly."
          description="Everything you need to know about working with Thrivera. Still curious? We're one call away."
        />

        <div className="mx-auto max-w-3xl">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={i * 40}>
                <div className={`mb-3 overflow-hidden rounded-2xl border transition-colors ${isOpen ? "border-blue-200 bg-blue-50/40" : "border-slate-200 bg-white hover:border-slate-300"}`}>
                  <button
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left"
                  >
                    <span className="text-sm font-semibold text-slate-900 md:text-base">{f.q}</span>
                    <span className={`grid h-8 w-8 flex-shrink-0 place-items-center rounded-full transition-all ${isOpen ? "bg-blue-600 text-white rotate-45" : "bg-slate-100 text-slate-500"}`}>
                      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </span>
                  </button>
                  <div
                    className="grid transition-[grid-template-rows] duration-300 ease-out"
                    style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 text-sm leading-relaxed text-slate-600">{f.a}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}