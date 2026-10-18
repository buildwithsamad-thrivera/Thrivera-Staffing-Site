import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";

export function AboutStory() {
  return (
    <section className="bg-white py-20 md:py-28">
      <Container>
        {/* Section headline */}
        <div className="max-w-3xl">
          <Kicker index="01" label="Who We Are" />
          <h2 className="mt-5 text-3xl font-black leading-[1.1] tracking-tight text-navy-900 md:text-4xl">
            Empowering Businesses Through People, Process &amp; Technology.
          </h2>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Narrative */}
          <div className="order-2 lg:order-1 lg:col-span-7">
            <div className="space-y-5 text-base leading-relaxed text-navy-900/70">
              <p>
                Thrivera is a workforce solutions and HR services company established
                in 2018, with a clear mission to help organizations build agile,
                compliant, and high-performing workforces across India.
              </p>
              <p>
                We partner with businesses to deliver end-to-end workforce solutions
                including contract and permanent staffing, bulk and project-based
                hiring, payroll management, statutory compliance, RPO services, and
                digital HR solutions. Our approach combines deep industry knowledge,
                strong compliance expertise, and technology-driven processes to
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

            {/* Pull-quote for the closing statement */}
            <blockquote className="mt-10 border-l-2 border-accent-500 pl-6">
              <p className="text-xl font-bold leading-snug tracking-tight text-navy-900 md:text-2xl">
                We go beyond traditional staffing by acting as a long-term workforce
                partner, helping businesses scale efficiently, compliantly, and
                confidently.
              </p>
            </blockquote>
          </div>

          {/* Image + badge */}
          <div className="order-1 lg:order-2 lg:col-span-5">
            <div className="relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
                <img
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80"
                  alt="Thrivera workforce team collaborating"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/55 via-transparent to-transparent" />
              </div>

                {/* Since 2018 badge */}
                <div className="absolute -left-4 top-8 hidden rounded-md bg-accent-500 px-3.5 py-2 shadow-lg md:block">
                <p className="kicker text-[.5rem] text-white/70">Operating since</p>
                <p className="text-sm font-black tabular text-white">2018</p>
                </div>

              {/* Bottom glass card */}
              <div className="absolute inset-x-4 bottom-4 rounded-md bg-white p-4 shadow-xl">
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-md bg-navy-900 text-white">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>
                      <path d="m9 12 2 2 4-4"/>
                    </svg>
                  </span>
                  <div>
                    <p className="text-xs font-bold text-navy-900">
                      Long-term workforce partner
                    </p>
                    <p className="text-[10px] text-navy-900/60">
                      Compliant · Agile · Technology-led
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