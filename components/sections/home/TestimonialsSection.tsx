import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";
import { Icon } from "@/components/icons";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/Reveal";

const TESTIMONIALS = [
  {
    quote:
      "Thrivera helped us scale our workforce across multiple locations with structured payroll and statutory documentation support. Their organized approach and responsiveness made them a dependable long-term partner.",
    name: "HR Head",
    role: "National Logistics Company",
    avatar: "/images/client-1.jpg",
  },
  {
    quote:
      "From bulk hiring to payroll management, Thrivera handled our workforce operations seamlessly. Their technology-driven processes significantly improved visibility and turnaround time.",
    name: "Operations Manager",
    role: "Retail & FMCG Enterprise",
    avatar: "/images/client-2.jpg",
  },
  {
    quote:
      "The Thrivera team demonstrated strong expertise in permanent hiring and leadership recruitment. Every hire was well-aligned with our business requirements and culture.",
    name: "Talent Acquisition Lead",
    role: "Leading Manufacturing Organization",
    avatar: "/images/client-3.jpg",
  },
];

export function TestimonialsSection() {
  return (
    <section className="border-y border-border-default bg-surface-warm py-20 md:py-24">
      <Container>
        <Reveal className="mb-12 max-w-3xl">
          <Kicker index="04" label="Testimonials" />
          <h2 className="mt-5 text-[1.875rem] font-normal leading-[1.2] tracking-[-0.02em] text-ink md:text-[2.5rem]">
            What our clients say about{" "}
            <span className="font-semibold text-navy-900">working with Thrivera.</span>
          </h2>
        </Reveal>

        <StaggerGroup className="grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <StaggerItem key={t.name} className="flex">
              <figure
                className="flex h-full w-full flex-col rounded-[24px] border border-border-default bg-white p-8 card-shadow-sm transition-all duration-300 hover:-translate-y-1 hover:card-shadow-md"
              >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-1 text-accent-500" aria-label="5 out of 5 stars">
                  {[0, 1, 2, 3, 4].map((star) => (
                    <Icon.Star key={star} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-surface-subtle px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.06em] text-teal-700">
                  <Icon.CheckCircle className="h-3 w-3" />
                  Verified Client
                </span>
              </div>

              <Icon.Quote className="mt-5 h-6 w-6 text-navy-900/20" />

              <blockquote className="mt-3 flex-1 text-[15px] leading-[1.7] text-ink">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              <figcaption className="mt-7 flex items-center gap-3.5 border-t border-border-subtle pt-5">
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-border-default bg-surface-subtle">
                  {/* <Image
                    src={t.avatar}
                    alt={`${t.name}, ${t.role}`}
                    fill
                    loading="lazy"
                    sizes="48px"
                    className="object-cover object-top"
                  /> */}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-ink">{t.name}</p>
                  <p className="mt-0.5 truncate text-xs text-ink-muted">{t.role}</p>
                </div>
              </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
