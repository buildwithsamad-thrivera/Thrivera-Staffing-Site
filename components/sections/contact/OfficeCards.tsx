import Image from "next/image";
import { Icon } from "@/components/icons";
import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";

const OFFICES = [
  {
    city: "Gurugram",
    label: "Headquarters",
    image: "/images/office-gurugram.jpg",
    imageAlt: "Modern corporate glass towers at DLF Corporate Greens in Gurugram",
    lines: [
      "DLF Corporate Greens",
      "Tower-1, Sector-74A",
      "Gurugram 122004, Haryana",
    ],
    mapsUrl: "https://maps.google.com/?q=DLF+Corporate+Greens+Gurugram",
  },
  // {
  //   city: "Ahmedabad",
  //   label: "Office",
  //   image: "/images/office-ahmedabad.jpg",
  //   imageAlt: "Contemporary business hub skyline in Ahmedabad, Gujarat",
  //   lines: ["Ahmedabad", "Gujarat, India"],
  //   mapsUrl: "https://maps.google.com/?q=Ahmedabad+Gujarat",
  // },
];

export function OfficeCards() {
  return (
    <section className="border-t border-border-default bg-surface-subtle py-20 md:py-24">
      <Container>
        <div className="max-w-3xl">
          <Kicker index="03" label="Our Offices" />
          <h2 className="mt-5 text-[1.875rem] font-normal leading-[1.2] tracking-[-0.02em] text-ink md:text-[2.5rem]">
            Visit us or{" "}
            <span className="font-semibold text-navy-900">
              drop by for a conversation.
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-muted">
            Headquartered in Gurugram with PAN-India delivery capability
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {OFFICES.map((office) => (
            <div
              key={office.city}
              className="group overflow-hidden rounded-[24px] border border-border-default bg-white card-shadow-sm transition-all duration-300 hover:-translate-y-1 hover:card-shadow-md"
            >
              <div className="relative aspect-[16/9] overflow-hidden bg-surface-dark">
                <Image
                  src={office.image}
                  alt={office.imageAlt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(21,26,30,0.2) 0%, rgba(21,26,30,0.65) 100%)",
                  }}
                />

                <div className="absolute left-4 top-4 rounded-full bg-surface-dark/80 px-3 py-1 backdrop-blur-xs">
                  <p className="kicker text-[10px] text-white/90">{office.label}</p>
                </div>

                <div className="absolute bottom-4 left-4 flex items-center gap-2 text-white">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-accent-500 text-white">
                    <Icon.MapPin className="h-4 w-4" />
                  </span>
                  <span className="text-sm font-semibold">{office.city}, India</span>
                </div>
              </div>

              <div className="flex items-start justify-between gap-4 p-6 md:p-7">
                <div>
                  <h3 className="text-lg font-bold tracking-tight text-ink">
                    {office.city}
                  </h3>
                  <div className="mt-2 space-y-0.5 text-sm text-ink-muted">
                    {office.lines.map((line, i) => (
                      <p key={i}>{line}</p>
                    ))}
                  </div>
                </div>
                <a
                  href={office.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-[2px] border border-border-default bg-surface-subtle px-3.5 py-2 text-xs font-semibold text-ink transition-colors hover:border-navy-900 hover:bg-navy-900 hover:text-white"
                >
                  Directions
                  <Icon.ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
