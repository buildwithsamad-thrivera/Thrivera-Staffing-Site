import Link from "next/link";
import { Icon } from "@/components/icons";
import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";

const PILLS = [
  { icon: Icon.Users,    text: "People-first culture" },
  { icon: Icon.Sparkles, text: "Continuous learning" },
  { icon: Icon.Globe,    text: "Diverse industries" },
];

export function CareerHero() {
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
            <span className="text-navy-900">Career</span>
          </nav>

          <div className="mt-8 max-w-4xl">
            <Kicker index="01" label="Career" />

            <h1 className="mt-6 text-[2.5rem] font-black leading-[1.02] tracking-[-0.03em] text-navy-900 md:text-5xl lg:text-6xl">
              Grow Your Career with a{" "}
              <span className="relative inline-block">
                <span className="relative z-10">People-First</span>
                <span className="absolute -bottom-1 left-0 h-1.5 w-full bg-accent-500" />
              </span>{" "}
              Organization
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-navy-900/70">
              At Thrivera, we believe people are at the core of every successful
              organization. We offer a collaborative work environment, continuous
              learning opportunities, and exposure to diverse industries—helping
              professionals build meaningful and rewarding careers.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              {PILLS.map((p) => {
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