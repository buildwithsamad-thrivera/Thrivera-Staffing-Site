import Link from "next/link";
import { Icon } from "@/components/icons";
import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";

const TRUST_PILLS = [
  { icon: Icon.Clock,      text: "48-hour response" },
  { icon: Icon.Shield,     text: "No obligation" },
  { icon: Icon.Headphones, text: "Senior experts" },
];

export function ContactHero() {
  return (
    <section className="relative overflow-hidden border-b border-navy-900/10 bg-cream-50">
      <div className="absolute inset-0 grid-lines opacity-40" />
      <div className="absolute -top-32 right-1/3 h-[420px] w-[420px] rounded-full bg-accent-500/8 blur-[120px]" />

      <Container className="relative">
        <div className="py-16 lg:py-24">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs text-navy-900/50">
            <Link href="/" className="hover:text-navy-900">Home</Link>
            <span>/</span>
            <span className="text-navy-900">Contact Us</span>
          </nav>

          <div className="mt-8 max-w-4xl">
            <Kicker index="01" label="Contact Us" />

            <h1 className="mt-6 text-[2.5rem] font-black leading-[1.02] tracking-[-0.03em] text-navy-900 md:text-5xl lg:text-6xl">
              Talk to our{" "}
              <span className="relative inline-block">
                <span className="relative z-10">workforce experts.</span>
                <span className="absolute -bottom-1 left-0 h-1.5 w-full bg-accent-500" />
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-navy-900/70">
              Tell us about your hiring, payroll, or compliance challenge. We&apos;ll
              respond within 48 hours with a clear, no-obligation proposal from a
              senior member of our team.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              {TRUST_PILLS.map((p) => {
                const I = p.icon;
                return (
                  <div
                    key={p.text}
                    className="flex items-center gap-2 rounded-md border border-navy-900/10 bg-white px-3.5 py-2"
                  >
                    <I className="h-4 w-4 text-accent-600" />
                    <span className="text-xs font-semibold text-navy-900">
                      {p.text}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}