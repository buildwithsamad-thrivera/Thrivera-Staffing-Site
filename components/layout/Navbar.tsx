"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { Button } from "@/components/ui/Button";

const LOGO_URL = "/thrivera logo site.png";

type MenuItem = { href: string; label: string; desc?: string };

const SERVICES: MenuItem[] = [
  { href: "/services/workforce-staffing",   label: "Workforce Staffing Solutions",   desc: "Flexible staffing for changing demands" },
  { href: "/services/permanent-hiring",     label: "Permanent Hiring Solutions",     desc: "Strategic talent acquisition for long-term roles" },
  { href: "/services/payroll-compliance",   label: "Payroll & Statutory Compliance", desc: "Accurate, transparent payroll management" },
  { href: "/services/rpo-outsourcing",      label: "RPO & Workforce Outsourcing",    desc: "End-to-end recruitment outsourcing" },
  { href: "/services/digital-hr",           label: "Digital HR Solutions",           desc: "HRMS, onboarding, self-service portal" },
];

const NAV = [
  { href: "/",         label: "Home" },
  { href: "/about",    label: "About Us" },
  { href: "/services", label: "Services", hasMenu: true },
  { href: "/careers",  label: "Career" },
  { href: "/contact",  label: "Contact Us" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const s = () => setScrolled(window.scrollY > 8);
    s();
    window.addEventListener("scroll", s, { passive: true });
    return () => window.removeEventListener("scroll", s);
  }, []);

  return (
    <>
      {/* Utility bar */}
      <div className="hidden border-b border-white/10 bg-navy-950 py-2 text-xs text-white/70 md:block">
        <div className="container-x flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <Icon.Building className="h-3.5 w-3.5 text-accent-400" />
              Ahmedabad · Serving PAN India
            </span>
            <span className="h-3 w-px bg-white/15" />
            <a href="tel:+910000000000" className="flex items-center gap-1.5 hover:text-white">
              <Icon.Smartphone className="h-3.5 w-3.5 text-accent-400" /> +91 00000 00000
            </a>
            <a href="mailto:info@thrivera.in" className="flex items-center gap-1.5 hover:text-white">
              <Icon.Globe className="h-3.5 w-3.5 text-accent-400" /> info@thrivera.in
            </a>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-accent-400">
              <Icon.Shield className="h-3.5 w-3.5" /> 100% statutory compliance
            </span>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <header
        onMouseLeave={() => setServicesOpen(false)}
        className={`sticky top-0 z-50 border-b transition-all ${
          scrolled ? "border-navy-900/8 bg-white/90 backdrop-blur-lg" : "border-transparent bg-cream-50"
        }`}
      >
        <div className="container-x flex h-16 items-center justify-between gap-6">
          {/* Logo */}
          <Link href="/" className="flex shrink-0 items-center" aria-label="Thrivera — Home">
            <Image
              src={LOGO_URL}
              alt="Thrivera Workforce Solutions"
              width={180}
              height={40}
              priority
              className="h-9 w-auto bg-black/80 p-1.5 rounded-md"
            />
          </Link>

          <nav className="hidden h-full items-center gap-1 lg:flex">
            {NAV.map((item) => (
              <div
                key={item.href}
                className="relative h-full"
                onMouseEnter={() => setServicesOpen(!!item.hasMenu)}
              >
                <Link
                  href={item.href}
                  className="flex h-full items-center gap-1 px-4 text-sm font-medium text-navy-900/65 transition-colors hover:text-navy-900"
                >
                  {item.label}
                  {item.hasMenu && (
                    <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="none" stroke="currentColor" strokeWidth={2}>
                      <path d="M2 4l4 4 4-4" />
                    </svg>
                  )}
                </Link>

                {item.hasMenu && (
                  <div
                    className={`absolute left-0 top-full z-40 pt-3 transition-all duration-200 ${
                      servicesOpen
                        ? "pointer-events-auto opacity-100 translate-y-0"
                        : "pointer-events-none opacity-0 -translate-y-1"
                    }`}
                  >
                    <div className="w-[420px] overflow-hidden rounded-lg border border-navy-900/10 bg-white shadow-2xl">
                      {SERVICES.map((it) => (
                        <Link
                          key={it.href}
                          href={it.href}
                          className="group flex flex-col gap-1 border-b border-navy-900/5 p-4 last:border-b-0 transition-colors hover:bg-cream-50"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-semibold text-navy-900 group-hover:text-brand-700">
                              {it.label}
                            </span>
                            <Icon.ArrowUpRight className="h-3.5 w-3.5 text-navy-900/25 group-hover:text-brand-700" />
                          </div>
                          <span className="text-xs text-navy-900/55">{it.desc}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Button href="/contact" variant="accent" size="md">
              Talk to Experts <Icon.ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </div>

          <button
            onClick={() => setMobileOpen(true)}
            className="grid h-10 w-10 place-items-center rounded-md border border-navy-900/10 lg:hidden"
            aria-label="Open menu"
          >
            <Icon.Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div className="absolute inset-0 bg-navy-950/50 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <div className="absolute right-0 top-0 h-full w-[88%] max-w-md overflow-y-auto bg-cream-50">
            <div className="flex items-center justify-between border-b border-navy-900/10 px-5 py-4">
              <Link href="/" onClick={() => setMobileOpen(false)} aria-label="Thrivera — Home">
                <Image
                  src={LOGO_URL}
                  alt="Thrivera"
                  width={140}
                  height={32}
                  className="h-7 w-auto"
                />
              </Link>
              <button onClick={() => setMobileOpen(false)} className="grid h-9 w-9 place-items-center rounded-md hover:bg-navy-900/5">
                <Icon.X className="h-5 w-5" />
              </button>
            </div>
            <nav className="p-5">
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between rounded-md px-3 py-3 text-base font-medium text-navy-900 hover:bg-white"
                >
                  {item.label}
                  <Icon.ArrowRight className="h-4 w-4 text-navy-900/30" />
                </Link>
              ))}
              <Button href="/contact" variant="accent" size="lg" className="mt-4 w-full">
                Talk to Experts
              </Button>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}