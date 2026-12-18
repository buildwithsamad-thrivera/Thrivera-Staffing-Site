import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";
import { Marquee } from "@/components/ui/Marquee";
import { AnimatedStatValue } from "@/components/ui/Counter";
import { StaggerGroup, StaggerItem } from "@/components/ui/Reveal";

const STATS = [
  { k: "85+", l: "Active Workforce Engagements", sub: "Across India" },
  { k: "Since 2018", l: "Enterprise Delivery Track Record", sub: "Renewal & referral" },
  { k: "PAN-India", l: "Structured Workforce Operations", sub: "Dedicated account governance" },
];

const LOGOS = [
  "Mitsubishi Electric",
  "Carrier",
  "Midea",
  "Daikin",
  "Blue Star",
  "O General",
  "Electrolux",
  "Blowhot",
  "Britannia",
  "Paras",
  "Tata Consumer Products",
  "Tata Communications",
  "Airtel Business",
  "HP",
  "Kaff",
  "Lenovo",
  "Dell",
];

export function TrustBand() {
  return (
    <section className="border-b border-white/10 bg-surface-dark py-16 text-white md:py-20">
      <Container>
        <Kicker label="Trusted Clients & Partners" dark className="mb-10" />

        <StaggerGroup className="grid gap-8 md:grid-cols-3 md:gap-0 md:divide-x md:divide-white/15">
          {STATS.map((s) => (
            <StaggerItem
              key={s.l}
              className="md:px-10 md:first:pl-0 md:last:pr-0"
            >
              <p className="tabular text-5xl font-light leading-none tracking-tight text-white md:text-[3.75rem]">
                <AnimatedStatValue value={s.k} />
              </p>
              <p className="mt-4 text-base font-semibold text-white">{s.l}</p>
              <p className="mt-1 text-xs uppercase tracking-[0.1em] text-white/55">
                {s.sub}
              </p>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <div className="mt-14 border-t border-white/10 pt-8">
          <p className="kicker mb-4 text-center text-[11px] text-white/50">
            Enterprises we serve
          </p>
          <Marquee speed={55}>
            {LOGOS.map((l) => (
              <div
                key={l}
                className="whitespace-nowrap text-sm font-semibold tracking-wide text-white/45 transition-colors hover:text-white/85"
              >
                {l}
              </div>
            ))}
          </Marquee>
        </div>
      </Container>
    </section>
  );
}
