import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";

export const metadata: Metadata = {
  title: "404 — Page Not Found",
  description:
    "The page you are looking for could not be found. Explore Thrivera Staffing Services or return to the homepage.",
};

const QUICK_LINKS = [
  {
    href: "/services",
    label: "Services",
    desc: "Workforce staffing, permanent hiring, payroll & HR operations.",
    icon: Icon.Briefcase,
  },
  {
    href: "/careers",
    label: "Careers",
    desc: "Browse live openings or join our talent pool.",
    icon: Icon.Users,
  },
  {
    href: "/contact",
    label: "Contact Us",
    desc: "Speak with a senior workforce specialist within 48 hours.",
    icon: Icon.Mail,
  },
];

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-subtle text-ink">
      {/* Minimal branded top bar */}
      <header className="border-b border-border-default bg-white">
        <Container className="flex h-[72px] items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-500"
            aria-label="Thrivera Staffing Services — Home"
          >
            <Image
              src="/logo/v1.png"
              alt="Thrivera Emblem"
              width={36}
              height={36}
              className="h-9 w-9 object-contain"
            />
            <div className="flex flex-col leading-none">
              <span className="text-[1.1rem] font-bold tracking-[0.06em] text-navy-900">
                THRIVERA
              </span>
              <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-muted">
                Staffing Services
              </span>
            </div>
          </Link>

          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 rounded-[2px] border border-border-default bg-white px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-navy-900 hover:bg-surface-subtle"
          >
            Talk to Experts
            <Icon.ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </Container>
      </header>

      {/* Main 404 Content */}
      <main id="main-content" tabIndex={-1} className="flex flex-1 items-center py-16 focus:outline-none md:py-24">
        <Container>
          <div className="mx-auto max-w-3xl overflow-hidden rounded-[24px] border border-border-default bg-white card-shadow-md">
            <div className="h-1.5 w-full bg-accent-500" />

            <div className="p-8 md:p-12">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <Kicker label="Error 404" />
                <span className="tabular rounded-full border border-border-default bg-surface-subtle px-3 py-1 text-xs font-bold tracking-[0.08em] text-navy-900">
                  STATUS 404
                </span>
              </div>

              <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-baseline sm:gap-6">
                <span className="tabular text-5xl font-bold tracking-tight text-navy-900 md:text-6xl">
                  404
                </span>
                <div>
                  <h1 className="text-2xl font-bold tracking-tight text-ink md:text-3xl">
                    We couldn&apos;t find that page.
                  </h1>
                  <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-ink-muted md:text-base">
                    The link may have moved, expired, or been mistyped. Return to
                    the homepage or jump directly to one of our core sections
                    below.
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 rounded-[2px] bg-accent-500 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-accent-600"
                >
                  Back to Home
                  <Icon.ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-[2px] border border-border-default bg-white px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-navy-900 hover:bg-surface-subtle"
                >
                  Contact Support
                </Link>
              </div>

              <div className="mt-10 border-t border-border-subtle pt-8">
                <p className="kicker text-[11px] text-ink-muted">Quick Links</p>
                <div className="mt-4 grid gap-4 sm:grid-cols-3">
                  {QUICK_LINKS.map((item) => {
                    const ItemIcon = item.icon;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="group flex flex-col justify-between rounded-[16px] border border-border-default bg-surface-subtle p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-navy-900/30 hover:bg-white hover:card-shadow-sm"
                      >
                        <div>
                          <span className="grid h-9 w-9 place-items-center rounded-[8px] bg-navy-900 text-white transition-colors group-hover:bg-accent-500">
                            <ItemIcon className="h-4 w-4" />
                          </span>
                          <p className="mt-3 text-sm font-bold text-ink">
                            {item.label}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                            {item.desc}
                          </p>
                        </div>
                        <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-accent-600">
                          Explore
                          <Icon.ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </main>
    </div>
  );
}
