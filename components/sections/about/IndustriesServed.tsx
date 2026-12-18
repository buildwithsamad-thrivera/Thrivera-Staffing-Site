import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/Reveal";

const INDUSTRIES = [
  "Retail",
  "Logistics",
  "Manufacturing",
  "BFSI",
  "E-commerce",
  "Telecom",
  "Healthcare",
  "Aviation",
  "IT",
];

export function IndustriesServed() {
  return (
    <section
      id="industries"
      className="border-y border-border-default bg-surface-subtle py-20 md:py-24"
    >
      <Container>
        <Reveal className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Kicker index="02" label="Industries Served" />
            <h2 className="mt-5 text-[1.875rem] font-normal leading-[1.2] tracking-[-0.02em] text-ink md:text-[2.5rem]">
              Trusted across{" "}
              <span className="font-semibold text-navy-900">diverse industries.</span>
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-ink-muted lg:col-span-5 md:text-base">
            From high-volume retail and logistics to regulated BFSI and healthcare —
            our teams adapt to the regulatory workflows, culture, and operational realities of
            each sector.
          </p>
        </Reveal>

        <StaggerGroup className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {INDUSTRIES.map((ind, i) => (
            <StaggerItem key={ind}>
              <div
                className="flex items-center gap-3.5 rounded-[16px] border border-border-default bg-white p-5 card-shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-navy-900/30 hover:card-shadow-md md:p-6"
              >
                <span className="tabular text-xs font-bold text-accent-600">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-sm font-semibold tracking-tight text-ink md:text-base">
                  {ind}
                </span>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
