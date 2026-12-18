import Image from "next/image";
import { Icon } from "@/components/icons";
import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";

export function AboutStory() {
  return (
    <section className="bg-surface-page py-20 md:py-24">
      <Container>
        <div className="max-w-3xl">
          <Kicker index="01" label="Who We Are" />
          <h2 className="mt-5 text-[1.875rem] font-normal leading-[1.2] tracking-[-0.02em] text-ink md:text-[2.5rem]">
            Empowering Businesses Through{" "}
            <span className="font-semibold text-navy-900">
              People, Process &amp; Technology.
            </span>
          </h2>
        </div>

        <div className="mt-12 grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Narrative */}
          <div className="order-2 lg:order-1 lg:col-span-7">
            <div className="space-y-5 text-base leading-[1.65] text-ink-muted">
              <p>
                Thrivera is a workforce solutions and HR services company established
                in 2018, with a clear mission to help organizations build agile,
                accountable, and high-performing workforces across India.
              </p>
              <p>
                We partner with businesses to deliver end-to-end workforce solutions
                including contract and permanent staffing, bulk and project-based
                hiring, payroll operations, statutory documentation support, RPO services, and
                digital HR solutions. Our approach combines deep industry knowledge,
                structured operational governance, and technology-driven processes to
                simplify workforce management and enable sustainable growth.
              </p>
              <p>
                At Thrivera, we leverage robust digital platforms, including in-house
                HRMS and onboarding solutions, to streamline hiring, attendance,
                payroll, and employee lifecycle management. This allows our clients to
                gain better visibility, faster turnaround times, and enhanced
                operational control.
              </p>
              <p>
                Headquartered in Gurugram, India, with PAN-India delivery capability,
                Thrivera serves organizations across diverse industries such as Retail,
                Logistics, Manufacturing, BFSI, E-commerce, Telecom, Healthcare,
                Aviation, and IT.
              </p>
            </div>

            <blockquote className="mt-10 rounded-[16px] border-l-4 border-accent-500 bg-surface-warm p-6 md:p-8">
              <p className="text-lg font-semibold leading-snug tracking-tight text-ink md:text-xl">
                We go beyond traditional staffing by acting as a long-term workforce
                partner, helping businesses scale efficiently, reliably, and
                confidently.
              </p>
            </blockquote>
          </div>

          {/* Image + badge */}
          <div className="order-1 lg:order-2 lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] border border-border-default bg-surface-subtle card-shadow-md">
                <Image
                  src="/images/about-story.jpg"
                  alt="Thrivera executive leadership workshop in Gurugram boardroom"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(21,26,30,0) 45%, rgba(21,26,30,0.68) 100%)",
                  }}
                />
              </div>

              <div className="absolute -left-4 top-8 hidden rounded-[16px] border border-white/15 bg-navy-900 px-4 py-2.5 text-white card-shadow-xs md:block">
                <p className="kicker text-[10px] text-accent-300">Operating since</p>
                <p className="mt-0.5 tabular text-base font-bold">2018</p>
              </div>

              <div className="absolute inset-x-4 bottom-4 rounded-[16px] border border-border-subtle bg-white p-4 card-shadow-md">
                <div className="flex items-center gap-3.5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[10px] bg-navy-900 text-white">
                    <Icon.Shield className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-ink">
                      Long-term workforce partner
                    </p>
                    <p className="text-xs text-ink-muted">
                      Accountable · Agile · Technology-led
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
