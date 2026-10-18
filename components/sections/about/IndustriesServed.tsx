import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";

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
    <section className="border-y border-navy-900/10 bg-cream-50 py-20 md:py-24">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Kicker index="02" label="Industries Served" />
            <h2 className="mt-5 text-3xl font-black leading-[1.1] tracking-tight text-navy-900 md:text-4xl">
              Trusted across diverse industries.
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-navy-900/60 lg:col-span-5">
            From high-volume retail and logistics to regulated BFSI and healthcare —
            our teams adapt to the compliance, culture, and operational realities of
            each sector.
          </p>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden rounded-lg border border-navy-900/10 bg-navy-900/10 grid-cols-2 sm:grid-cols-3">
          {INDUSTRIES.map((ind, i) => (
            <div
              key={ind}
              className="flex items-center gap-3 bg-white p-5 md:p-6"
            >
              <span className="tabular text-xs font-bold text-accent-500">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-sm font-bold tracking-tight text-navy-900 md:text-base">
                {ind}
              </span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}