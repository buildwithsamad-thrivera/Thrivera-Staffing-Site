import Link from "next/link";
import { Icon } from "@/components/icons";
import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";

const TRUST_PILLS = [
  { icon: Icon.Clock, text: "48-hour response" },
  { icon: Icon.Shield, text: "No obligation" },
  { icon: Icon.Headphones, text: "Senior experts" },
];

export function ContactHero() {
  return (
    <section className="border-b border-border-default bg-surface-subtle">
      <Container className="py-14 md:py-20 lg:py-24">
        <nav className="flex items-center gap-2 text-xs font-medium text-ink-muted" aria-label="Breadcrumb">
          <Link href="/" className="transition-colors hover:text-navy-900">
            Home
          </Link>
          <span>/</span>
          <span className="text-ink">Contact Us</span>
        </nav>

        <div className="mt-8 max-w-4xl">
          <Kicker index="01" label="Contact Us" />

          <h1 className="mt-6 text-[2.375rem] font-normal leading-[1.12] tracking-[-0.025em] text-ink sm:text-[3rem] lg:text-[3.75rem]">
            Talk to our{" "}
            <span className="font-bold text-navy-900 underline decoration-accent-500 decoration-[3px] underline-offset-[6px]">
              workforce experts.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-[1.6] text-ink-muted md:text-lg">
            Tell us about your hiring, payroll, or workforce operations challenge. We&apos;ll
            respond within 48 hours with a clear, no-obligation proposal from a
            senior member of our team.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {TRUST_PILLS.map((p) => {
              const I = p.icon;
              return (
                <div
                  key={p.text}
                  className="flex items-center gap-2.5 rounded-full border border-border-default bg-white px-4 py-2 card-shadow-sm"
                >
                  <I className="h-4 w-4 text-accent-600" />
                  <span className="text-xs font-semibold text-ink">{p.text}</span>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
