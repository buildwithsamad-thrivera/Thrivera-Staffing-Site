import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";

const TEAM = [
  {
    name: "Ethan Reynolds",
    role: "Chief Executive Officer",
    photo: "/images/team-1.jpg",
  },
  {
    name: "Sophia Lee",
    role: "Head of Recruitment",
    photo: "/images/team-2.jpg",
  },
  {
    name: "Daniel Carter",
    role: "HR Consultant",
    photo: "/images/team-3.jpg",
  },
  {
    name: "Olivia Martinez",
    role: "Acquisition Manager",
    photo: "/images/team-4.jpg",
  },
];

export function TeamSection() {
  return (
    <section className="bg-surface-page py-20 md:py-24">
      <Container>
        <div className="max-w-3xl">
          <Kicker index="03" label="Team" />
          <h2 className="mt-5 text-[1.875rem] font-normal leading-[1.2] tracking-[-0.02em] text-ink md:text-[2.5rem]">
            Meet the experts{" "}
            <span className="font-semibold text-navy-900">behind our success.</span>
          </h2>
          <p className="mt-5 text-base leading-[1.65] text-ink-muted">
            Our leadership team brings together deep industry expertise, strong
            operational governance knowledge, and a shared commitment to delivering reliable
            workforce solutions. With hands-on experience across staffing,
            recruitment, payroll, and HR operations, the Thrivera team works
            collaboratively to help clients build agile, accountable, and
            high-performing workforces.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((m) => (
            <div key={m.name} className="group">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] border border-border-default bg-surface-subtle card-shadow-sm transition-all duration-300 group-hover:-translate-y-1 group-hover:card-shadow-md">
                <Image
                  src={m.photo}
                  alt={`${m.name} — ${m.role}`}
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(21,26,30,0) 45%, rgba(21,26,30,0.82) 100%)",
                  }}
                />

                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-base font-bold tracking-tight text-white">
                    {m.name}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-white/80">
                    {m.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
