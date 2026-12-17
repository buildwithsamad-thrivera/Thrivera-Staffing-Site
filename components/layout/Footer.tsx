import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { Container } from "@/components/ui/Container";
import { getWhatsAppUrl, HQ_ADDRESS, WHATSAPP_DISPLAY } from "@/lib/config/site";

const SERVICE_LINKS = [
  { href: "/services/workforce-staffing", label: "Workforce Staffing" },
  { href: "/services/permanent-hiring", label: "Permanent Hiring" },
  { href: "/services/payroll-compliance", label: "Payroll & Compliance" },
  { href: "/services/rpo-outsourcing", label: "RPO & Outsourcing" },
  { href: "/services/digital-hr", label: "Digital HR & HRMS" },
  { href: "/services/compliance-advisory", label: "Compliance Advisory" },
];

const INDUSTRY_LINKS = [
  { href: "/about#industries", label: "Technology & IT" },
  { href: "/about#industries", label: "Retail & E-commerce" },
  { href: "/about#industries", label: "Manufacturing" },
  { href: "/about#industries", label: "BFSI & Telecom" },
  { href: "/about#industries", label: "Logistics & Aviation" },
  { href: "/about#industries", label: "Healthcare" },
];

const COMPANY_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "All Services" },
  { href: "/#case-studies", label: "Case Studies" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact Us" },
];

export function Footer() {
  const whatsappUrl = getWhatsAppUrl(
    "Hi Thrivera team, I would like to connect regarding your staffing solutions."
  );

  return (
    <footer className="border-t border-white/10 bg-surface-dark text-white/75">
      <Container className="py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-block"
              aria-label="Thrivera Staffing Services — Home"
            >
              <Image
                src="/thrivera logo site.png"
                alt="Thrivera — Succeeding Together"
                width={190}
                height={110}
                className="h-14 w-auto object-contain"
              />
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/65">
              Enterprise workforce solutions since 2018. Recruitment, staffing,
              payroll, and statutory compliance across India.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-2.5 text-xs text-white/65">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5">
                <Icon.Shield className="h-3.5 w-3.5 text-accent-400" />
                Gurugram HQ · PAN-India Delivery
              </span>
            </div>
          </div>

          {/* Services */}
          <div className="lg:col-span-2">
            <p className="kicker text-[11px] text-white/50">Services</p>
            <ul className="mt-5 space-y-3 text-sm">
              {SERVICE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries */}
          <div className="lg:col-span-2">
            <p className="kicker text-[11px] text-white/50">Industries</p>
            <ul className="mt-5 space-y-3 text-sm">
              {INDUSTRY_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="lg:col-span-2">
            <p className="kicker text-[11px] text-white/50">Company</p>
            <ul className="mt-5 space-y-3 text-sm">
              {COMPANY_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-2">
            <p className="kicker text-[11px] text-white/50">Contact</p>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex gap-2.5">
                <Icon.Building className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" />
                <span>
                  {HQ_ADDRESS.suite}, {HQ_ADDRESS.building},{" "}
                  {HQ_ADDRESS.cityLine}
                </span>
              </li>
              <li className="flex gap-2.5">
                <Icon.Smartphone className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" />
                <a
                  href={HQ_ADDRESS.phoneHref}
                  className="transition-colors hover:text-white"
                >
                  {HQ_ADDRESS.phoneDisplay}
                </a>
              </li>
              <li className="flex gap-2.5">
                <Icon.MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" />
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  {WHATSAPP_DISPLAY}
                </a>
              </li>
              <li className="flex gap-2.5">
                <Icon.Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" />
                <a
                  href={`mailto:${HQ_ADDRESS.email}`}
                  className="transition-colors hover:text-white"
                >
                  {HQ_ADDRESS.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/50 md:flex-row">
          <p>
            © {process.env.BUILD_YEAR ?? "2026"} Thrivera Staffing Services Pvt.
            Ltd. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <Link href="/privacy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white">
              Terms of Use
            </Link>
            <Link href="/#faq" className="transition-colors hover:text-white">
              FAQs
            </Link>
            <Link href="/contact" className="transition-colors hover:text-white">
              Request Proposal
            </Link>
            <span className="flex items-center gap-1.5 text-white/65">
              <Icon.Lock className="h-3 w-3 text-accent-400" /> Enterprise
              Confidential
            </span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
