"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Icon } from "@/components/icons";
import { Button } from "@/components/ui/Button";
import { ScrollProgressBar } from "@/components/ui/ScrollProgressBar";
import { getWhatsAppUrl, HQ_ADDRESS, WHATSAPP_DISPLAY } from "@/lib/config/site";
import { SERVICES as SERVICE_LIST } from "@/lib/services";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services", hasMenu: true },
  { href: "/careers", label: "Career" },
  { href: "/contact", label: "Contact Us" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const whatsappHref = getWhatsAppUrl(
    "Hi Thrivera team, I would like to enquire about your staffing solutions."
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Top enterprise utility bar */}
      <div className="hidden border-b border-white/10 bg-surface-dark py-2.5 text-xs text-white/75 lg:block">
        <div className="container-x flex items-center justify-between gap-4">
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-1.5">
              <Icon.Building className="h-3.5 w-3.5 text-accent-400" />
              Gurugram HQ · PAN-India Delivery
            </span>
            <span className="h-3 w-px bg-white/15" />
            <a
              href={HQ_ADDRESS.phoneHref}
              className="flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <Icon.Smartphone className="h-3.5 w-3.5 text-accent-400" />
              {HQ_ADDRESS.phoneDisplay}
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <Icon.MessageCircle className="h-3.5 w-3.5 text-emerald-400" />
              {WHATSAPP_DISPLAY}
            </a>
            <a
              href={`mailto:${HQ_ADDRESS.email}`}
              className="flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <Icon.Mail className="h-3.5 w-3.5 text-accent-400" />
              {HQ_ADDRESS.email}
            </a>
          </div>
          <div className="flex items-center gap-2 font-medium text-accent-300">
            <Icon.Shield className="h-3.5 w-3.5" />
            <span>Audit-Ready Compliance</span>
          </div>
        </div>
      </div>

      {/* Main sticky header */}
      <header
        onMouseLeave={() => setServicesOpen(false)}
        className={`sticky top-0 z-50 border-b transition-all duration-200 ${
          scrolled
            ? "border-border-default bg-white/95 backdrop-blur-md card-shadow-sm"
            : "border-border-subtle bg-white"
        }`}
      >
        <div className="container-x flex h-[72px] items-center justify-between gap-6">
          {/* Light-mode Thrivera Brand Lockup */}
          <Link
            href="/"
            className="flex shrink-0 items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-500"
            aria-label="Thrivera Staffing Services — Home"
          >
            <Image
              src="/v1.webp"
              alt="Thrivera Emblem"
              width={40}
              height={40}
              priority
              className="h-9 w-9 object-contain"
            />
            <div className="flex flex-col leading-none">
              <span className="text-[1.15rem] font-bold tracking-[0.06em] text-navy-900">
                THRIVERA
              </span>
              <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-muted">
                Staffing Services
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden h-full items-center gap-1 lg:flex"
            aria-label="Main navigation"
          >
            {NAV.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href ||
                    pathname.startsWith(`${item.href}/`);

              return (
                <div
                  key={item.href}
                  className="relative flex h-full items-center"
                  onMouseEnter={() => setServicesOpen(!!item.hasMenu)}
                >
                  <Link
                    href={item.href}
                    className={`relative flex h-full items-center gap-1.5 px-4 text-sm font-medium transition-colors ${
                      isActive
                        ? "font-semibold text-navy-900"
                        : "text-ink-muted hover:text-navy-900"
                    }`}
                  >
                    {item.label}
                    {item.hasMenu && (
                      <svg
                        viewBox="0 0 12 12"
                        className={`h-3 w-3 transition-transform duration-200 ${
                          servicesOpen ? "rotate-180" : ""
                        }`}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.8}
                      >
                        <path d="M2.5 4.5 6 8l3.5-3.5" />
                      </svg>
                    )}
                    {isActive && (
                      <span className="absolute inset-x-4 bottom-0 h-[2px] bg-accent-500" />
                    )}
                  </Link>

                  {/* Enterprise Mega Menu */}
                  <AnimatePresence>
                    {item.hasMenu && servicesOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.98 }}
                        transition={{
                          duration: 0.2,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="absolute left-0 top-full z-40 pt-2"
                      >
                        <div className="w-[620px] overflow-hidden rounded-[16px] border border-border-default bg-white p-3 card-shadow-md">
                          <div className="mb-2 flex items-center justify-between border-b border-border-subtle px-3 pb-2.5 pt-1">
                            <span className="kicker text-[11px] text-ink-muted">
                              Enterprise Solutions Catalogue
                            </span>
                            <Link
                              href="/services"
                              onClick={() => setServicesOpen(false)}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:text-navy-900"
                            >
                              View all services
                              <Icon.ArrowRight className="h-3.5 w-3.5" />
                            </Link>
                          </div>
                          <div className="grid grid-cols-2 gap-1.5">
                            {SERVICE_LIST.map((svc) => {
                              const SvcIcon = svc.icon;
                              return (
                                <Link
                                  key={svc.slug}
                                  href={`/services/${svc.slug}`}
                                  onClick={() => setServicesOpen(false)}
                                  className="group flex items-start gap-3 rounded-[10px] p-3 transition-colors hover:bg-surface-subtle"
                                >
                                  <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-[5px] bg-navy-900/5 text-navy-900 transition-colors group-hover:bg-navy-900 group-hover:text-white">
                                    <SvcIcon className="h-4 w-4" />
                                  </span>
                                  <div className="min-w-0">
                                    <p className="text-[13px] font-semibold leading-snug text-ink group-hover:text-navy-900">
                                      {svc.title}
                                    </p>
                                    <p className="mt-0.5 line-clamp-1 text-xs text-ink-muted">
                                      {svc.tagline}
                                    </p>
                                  </div>
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

          {/* Header CTA */}
          <div className="hidden items-center gap-3 lg:flex">
            <Button href="/contact" variant="accent" size="md">
              Talk to Experts
              <Icon.ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Button>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="grid h-10 w-10 place-items-center rounded-[5px] border border-border-default bg-white text-ink transition-colors hover:bg-surface-subtle lg:hidden"
            aria-label="Open menu"
          >
            <Icon.Menu className="h-5 w-5" />
          </button>
        </div>

        <ScrollProgressBar />
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div
            className="fixed inset-0 z-[60] lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile menu"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="absolute inset-0 bg-surface-dark/60 backdrop-blur-xs"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="absolute right-0 top-0 flex h-full w-[88%] max-w-sm flex-col overflow-y-auto bg-white card-shadow-md"
            >
              <div className="flex items-center justify-between border-b border-border-default px-5 py-4">
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2.5"
                  aria-label="Thrivera — Home"
                >
                  <Image
                    src="/v1.webp"
                    alt="Thrivera"
                    width={32}
                    height={32}
                    className="h-8 w-8 object-contain"
                  />
                  <span className="text-base font-bold tracking-[0.06em] text-navy-900">
                    THRIVER<span className="text-accent-500">A</span>
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="grid h-9 w-9 place-items-center rounded-[5px] border border-border-subtle text-ink hover:bg-surface-subtle"
                  aria-label="Close menu"
                >
                  <Icon.X className="h-4 w-4" />
                </button>
              </div>

              <nav
                className="flex-1 space-y-1 p-5"
                aria-label="Mobile navigation"
              >
                {NAV.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between rounded-[5px] px-3 py-3 text-base font-semibold text-ink transition-colors hover:bg-surface-subtle"
                  >
                    {item.label}
                    <Icon.ArrowRight className="h-4 w-4 text-ink-subtle" />
                  </Link>
                ))}

                <div className="mt-4 border-t border-border-subtle pt-4">
                  <p className="kicker px-3 text-[11px] text-ink-muted">
                    Core Services
                  </p>
                  <div className="mt-2 space-y-1">
                    {SERVICE_LIST.map((svc) => (
                      <Link
                        key={svc.slug}
                        href={`/services/${svc.slug}`}
                        onClick={() => setMobileOpen(false)}
                        className="block rounded-[5px] px-3 py-2 text-sm text-ink-muted hover:bg-surface-subtle hover:text-ink"
                      >
                        {svc.title}
                      </Link>
                    ))}
                  </div>
                </div>
              </nav>

              <div className="space-y-3 border-t border-border-default bg-surface-subtle p-5">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-[2px] border border-border-default bg-white px-4 py-2.5 text-xs font-semibold text-ink transition-colors hover:border-navy-900"
                >
                  <Icon.MessageCircle className="h-4 w-4 text-emerald-600" />
                  WhatsApp {WHATSAPP_DISPLAY}
                </a>
                <Button
                  href="/contact"
                  variant="accent"
                  size="lg"
                  className="w-full"
                >
                  Talk to Experts
                  <Icon.ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
