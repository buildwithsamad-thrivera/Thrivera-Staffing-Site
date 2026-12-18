import Image from "next/image";
import { Icon } from "@/components/icons";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { TypewriterText } from "@/components/ui/TypewriterText";
import {
  HeroBackdrop,
  HeroItem,
  HeroStagger,
  HeroTrustBar,
} from "./HeroMotion";

const HERO_PHRASES = [
  "Pan-India Workforce",
  "Rapid Talent Deployment",
  "Managed Staffing",
  "Enterprise Talent",
];

const HERO_TRUST_STATS = [
  { value: "85+", label: "Enterprise Clients" },
  { value: "Dedicated Account Teams", label: "Single-Point Enterprise Support" },
  { value: "PAN-India", label: "Delivery & Support" },
];

export function Hero() {
  return (
    <section className="relative flex min-h-[640px] flex-col justify-between overflow-hidden bg-surface-dark text-white lg:min-h-[82vh]">
      {/* Full-bleed background photography with subtle Ken Burns scale */}
      <HeroBackdrop>
        <Image
          src="/images/hero-fullbleed.jpg"
          alt="Thrivera enterprise workforce and HR leaders collaborating inside a modern corporate office"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </HeroBackdrop>

      {/* Directional dark editorial scrim for AAA contrast on left-aligned copy */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#0c1f4a]/95 via-[#151a1e]/80 to-[#151a1e]/35"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0a1735]/80 via-transparent to-[#0c1f4a]/25"
      />

      {/* Main Hero Content */}
      <Container className="relative z-10 flex flex-1 items-center py-16 md:py-24">
        <HeroStagger className="max-w-3xl">
          <HeroItem>
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-accent-400" />
              <span className="kicker text-[11px] text-white/90">
                Since 2018 · PAN-India Workforce Solutions
              </span>
            </div>
          </HeroItem>

          <HeroItem>
            <h1 className="mt-7 text-[2.25rem] font-normal leading-[1.12] tracking-[-0.025em] text-white sm:text-[3rem] lg:text-[3.75rem] xl:text-[4.25rem]">
              Powering businesses with{" "}
              <span className="block font-bold text-accent-300">
                <TypewriterText phrases={HERO_PHRASES} />
              </span>
              &amp; technology-driven HR.
            </h1>
          </HeroItem>

          <HeroItem>
            <p className="mt-6 max-w-xl text-base leading-[1.65] text-white/85 md:text-lg">
              Thrivera helps organizations build flexible, accountable, and
              high-performing teams across India — through staffing, payroll
              operations, and digital HR solutions.
            </p>
          </HeroItem>

          <HeroItem>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Button
                href="/contact"
                variant="accent"
                size="lg"
                className="border-accent-500 bg-accent-500 hover:border-accent-400 hover:bg-accent-400"
              >
                Talk to Our Experts
                <Icon.ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Button>
              <Button
                href="/services"
                variant="outline-dark"
                size="lg"
                className="border-white/35 bg-white/10 text-white backdrop-blur-sm hover:bg-white hover:text-ink"
              >
                Explore Services
              </Button>
            </div>
          </HeroItem>
        </HeroStagger>
      </Container>

      {/* Bottom Frosted Trust / Stat Strip */}
      <HeroTrustBar className="relative z-10 border-t border-white/15 bg-[#0a1735]/75 backdrop-blur-md">
        <Container className="py-4 md:py-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:divide-x sm:divide-white/15">
            {HERO_TRUST_STATS.map((stat) => (
              <div
                key={stat.label}
                className="flex items-center gap-3 sm:px-6 sm:first:pl-0 sm:last:pr-0"
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-[5px] bg-accent-500/20 text-accent-300 ring-1 ring-accent-400/30">
                  <Icon.CheckCircle className="h-4 w-4" />
                </span>
                <div className="flex items-baseline gap-2.5">
                  <span className="tabular text-lg font-bold text-white md:text-xl">
                    {stat.value}
                  </span>
                  <span className="text-xs font-medium uppercase tracking-[0.08em] text-white/75">
                    {stat.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </HeroTrustBar>
    </section>
  );
}
