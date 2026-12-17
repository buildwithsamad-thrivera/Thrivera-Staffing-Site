import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";
import { Accordion } from "@/components/ui/Accordion";
import { Icon } from "@/components/icons";
import { Reveal } from "@/components/ui/Reveal";
import { HOME_FAQS } from "@/lib/faqs";

export function FAQSection() {
  return (
    <section id="faq" className="bg-surface-page py-20 md:py-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <Kicker index="05" label="FAQs" />
            <h2 className="mt-5 text-[1.875rem] font-normal leading-[1.2] tracking-[-0.02em] text-ink md:text-[2.25rem]">
              Frequently asked{" "}
              <span className="font-semibold text-navy-900">questions.</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted">
              Everything you need to know about working with Thrivera. Still
              curious? We&apos;re one call away.
            </p>
            <a
              href="mailto:info@thrivera.in"
              className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-teal-700 transition-colors hover:text-navy-900"
            >
              Ask us directly
              <Icon.ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </Reveal>

          <Reveal delay={80} className="lg:col-span-8">
            <Accordion items={HOME_FAQS} defaultOpen={0} />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
