import Image from "next/image";
import { Icon } from "@/components/icons";
import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

const PILLARS = [
  {
    icon: Icon.Zap,
    title: "Agile",
    desc: "Flexible staffing models built for scale and speed.",
  },
  {
    icon: Icon.Smartphone,
    title: "Technology-led",
    desc: "Digital onboarding, in-house HRMS, self-service portals.",
  },
  {
    icon: Icon.Shield,
    title: "Accountable",
    desc: "Dedicated account governance, SLA tracking, and senior escalation.",
  },
];

export function AboutSection() {
  return (
    <section className="bg-surface-page py-20 md:py-24">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left — Layered Dual-Photo Editorial Showcase */}
          <Reveal className="lg:col-span-6">
            <div className="relative mx-auto max-w-lg pb-12 pr-4 sm:pr-10 lg:max-w-none">
              <div className="absolute -left-3 -top-3 bottom-16 right-12 rounded-[28px] bg-surface-warm" />

              {/* Primary portrait photo */}
              <div className="relative aspect-[4/5] w-[86%] overflow-hidden rounded-[24px] border border-border-default bg-surface-subtle card-shadow-md">
                <Image
                  src="/images/about-team.jpg"
                  alt="Thrivera HR operations specialists and hiring leads planning workforce deployment"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 85vw, 40vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#151a1e]/45 via-transparent to-transparent"
                />
              </div>

              {/* Overlapping secondary workplace photo */}
              <div className="absolute bottom-0 right-0 w-[56%] overflow-hidden rounded-[24px] border-4 border-white bg-surface-subtle card-shadow-md">
                <div className="relative aspect-[4/3]">
                  <Image
                    src="/images/about-operations.jpg"
                    alt="Thrivera digital HR and workforce operations team reviewing client dashboards"
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 55vw, 25vw"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Floating credential badge */}
              <div className="absolute -right-1 top-8 rounded-[16px] border border-border-default bg-white px-4 py-3 card-shadow-md sm:right-2">
                <div className="flex items-center gap-2.5">
                  <span className="grid h-8 w-8 place-items-center rounded-[5px] bg-navy-900 text-white">
                    <Icon.Shield className="h-4 w-4 text-accent-400" />
                  </span>
                  <div>
                    <p className="kicker text-[10px] text-ink-muted">Enterprise Delivery</p>
                    <p className="text-xs font-bold text-navy-900">Since 2018 · Built for Scale</p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right — Editorial Narrative & Structured Pillars */}
          <Reveal delay={80} className="lg:col-span-6">
            <Kicker index="01" label="About Thrivera" />

            <h2 className="mt-5 text-[1.875rem] font-normal leading-[1.2] tracking-[-0.02em] text-ink md:text-[2.5rem]">
              Powering businesses with{" "}
              <span className="font-semibold text-navy-900">
                agile, accountable &amp; technology-driven
              </span>{" "}
              workforce solutions.
            </h2>

            <div className="mt-6 space-y-4 text-base leading-[1.65] text-ink-muted">
              <p>
                Thrivera is a workforce solutions and HR services company helping organizations
                build flexible, accountable, and high-performing teams across India. Since 2018,
                we have partnered with businesses to deliver reliable staffing, payroll operations,
                statutory support, and digital HR solutions tailored to their operational needs.
              </p>
              <p>
                By combining deep people expertise, structured governance frameworks, and technology-led
                platforms, we enable clients to gain better visibility, faster turnaround, and
                clear operational control over their workforce lifecycle.
              </p>
            </div>

            <div className="mt-8 space-y-3">
              {PILLARS.map((p) => {
                const I = p.icon;
                return (
                  <div
                    key={p.title}
                    className="flex items-start gap-4 rounded-[16px] border border-border-default bg-surface-warm p-4 transition-colors hover:bg-surface-subtle"
                  >
                    <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-[10px] border border-border-subtle bg-white text-navy-900">
                      <I className="h-4 w-4 text-accent-600" />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-ink">{p.title}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-ink-muted">{p.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8">
              <Button href="/about" variant="primary" size="lg">
                Learn More
                <Icon.ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
