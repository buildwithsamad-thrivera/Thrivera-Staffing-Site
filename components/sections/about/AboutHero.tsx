import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";

const FACTS = [
  { l: "Founded", k: "2018" },
  { l: "Headquarters", k: "Gurugram" },
  { l: "Delivery", k: "PAN-India" },
];

export function AboutHero() {
  return (
    <section className="border-b border-border-default bg-surface-subtle">
      <Container className="py-14 md:py-20 lg:py-24">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs font-medium text-ink-muted" aria-label="Breadcrumb">
          <Link href="/" className="transition-colors hover:text-navy-900">
            Home
          </Link>
          <span>/</span>
          <span className="text-ink">About Us</span>
        </nav>

        <div className="mt-8 max-w-4xl">
          <Kicker index="About" label="About Thrivera" />

          <h1 className="mt-6 text-[2.375rem] font-normal leading-[1.12] tracking-[-0.025em] text-ink sm:text-[3rem] lg:text-[3.75rem]">
            Digitally Empowering <br/>{" "}
            <span className="font-bold text-navy-900 underline decoration-accent-500 decoration-[3px] underline-offset-[6px]">
              India&apos;s Workforce
            </span>{" "}
          </h1>
          {/* <h1 className="mt-6 text-[2.375rem] font-normal leading-[1.12] tracking-[-0.025em] text-ink sm:text-[3rem] lg:text-[3.75rem]">
            Building Accountable, Agile &amp;{" "}
            <span className="font-bold text-navy-900 underline decoration-accent-500 decoration-[3px] underline-offset-[6px]">
              High-Performing
            </span>{" "}
            Workforces
          </h1> */}

          <p className="mt-6 max-w-2xl text-base leading-[1.6] text-ink-muted md:text-lg">
            We leverage technology, automation and innovative workforce solutions to simplify recruitment, 
            enhance productivity, streamline workforce management and empower Indian businesses with efficient, 
            connected and future-ready talent ecosystems
          </p>
        </div>

        {/* Quick fact pills */}
        <div className="mt-10 flex flex-wrap gap-4">
          {FACTS.map((f) => (
            <div
              key={f.l}
              className="rounded-[16px] border border-border-default bg-white px-5 py-3.5 card-shadow-sm"
            >
              <p className="kicker text-[10px] text-ink-muted">{f.l}</p>
              <p className="mt-1 tabular text-base font-bold text-navy-900">{f.k}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
