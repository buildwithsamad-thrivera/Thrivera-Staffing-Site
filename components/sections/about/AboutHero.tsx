import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";

const FACTS = [
  { l: "Founded",       k: "2018" },
  { l: "Headquarters",  k: "Gurugram" },
  { l: "Delivery",      k: "PAN-India" },
];

export function AboutHero() {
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
            <span className="text-navy-900">About Us</span>
          </nav>

          <div className="mt-8 max-w-4xl">
            <Kicker index="About" label="About Thrivera" />

            <h1 className="mt-6 text-[2.5rem] font-black leading-[1.02] tracking-[-0.03em] text-navy-900 md:text-5xl lg:text-6xl">
              Building Compliant, Agile &{" "}
              <span className="relative inline-block">
                <span className="relative z-10">High-Performing</span>
                <span className="absolute -bottom-1 left-0 h-1.5 w-full bg-accent-500" />
              </span>{" "}
              Workforces
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-navy-900/70">
              Since 2018, Thrivera has partnered with businesses to build agile,
              compliant, and high-performing workforces across India — through
              staffing, payroll, compliance, and digital HR solutions.
            </p>
          </div>

          {/* Quick fact pills */}
          <div className="mt-10 flex flex-wrap gap-3">
            {FACTS.map((f) => (
              <div
                key={f.l}
                className="rounded-md border border-navy-900/10 bg-white px-4 py-3"
              >
                <p className="kicker text-[.55rem] text-navy-900/45">{f.l}</p>
                <p className="mt-1 text-sm font-bold tabular text-navy-900">{f.k}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}