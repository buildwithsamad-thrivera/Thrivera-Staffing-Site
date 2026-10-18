import Link from "next/link";
import { Icon } from "@/components/icons";
import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-white/70">
      <div className="absolute inset-0 grid-lines-dark opacity-60" />

      <Container className="relative py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="relative grid h-8 w-8 place-items-center rounded-md bg-white text-sm font-black text-navy-900">
                T
                <span className="absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-sm bg-accent-500" />
              </span>
              <span className="text-base font-black tracking-tight text-white">THRIVERA</span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/55">
              Enterprise workforce solutions since 2011. Recruitment, staffing,
              payroll and compliance — PAN India.
            </p>
            <div className="mt-6 flex items-center gap-2">
              {["in", "x", "fb"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="grid h-8 w-8 place-items-center rounded-md border border-white/10 text-[10px] font-bold uppercase tracking-wider text-white/60 transition-colors hover:border-accent-500 hover:text-accent-400"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Sitemap */}
          <div className="lg:col-span-2">
            <p className="kicker text-white/40">Services</p>
            <ul className="mt-5 space-y-3 text-sm">
              <li><Link href="/services/recruitment" className="hover:text-white">Recruitment</Link></li>
              <li><Link href="/services/staffing-payroll" className="hover:text-white">Staffing & Payroll</Link></li>
              <li><Link href="/services/sales-marketing" className="hover:text-white">Sales & Marketing</Link></li>
              <li><Link href="/services/compliance" className="hover:text-white">Compliance</Link></li>
              <li><Link href="/services/onboarding" className="hover:text-white">Onboarding</Link></li>
              <li><Link href="/services/helpdesk" className="hover:text-white">Helpdesk</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="kicker text-white/40">Industries</p>
            <ul className="mt-5 space-y-3 text-sm">
              <li><Link href="/industries/technology-durables" className="hover:text-white">Technology</Link></li>
              <li><Link href="/industries/fmcg" className="hover:text-white">FMCG</Link></li>
              <li><Link href="/industries/home-appliances-hvac" className="hover:text-white">HVAC</Link></li>
              <li><Link href="/industries/automotive-mobility" className="hover:text-white">Automotive</Link></li>
              <li><Link href="/industries/telecom-digital" className="hover:text-white">Telecom</Link></li>
              <li><Link href="/industries/it-electronics" className="hover:text-white">IT & Electronics</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="kicker text-white/40">Company</p>
            <ul className="mt-5 space-y-3 text-sm">
              <li><Link href="/about" className="hover:text-white">About</Link></li>
              <li><Link href="/process" className="hover:text-white">Process</Link></li>
              <li><Link href="/compliance" className="hover:text-white">Compliance</Link></li>
              <li><Link href="/case-studies" className="hover:text-white">Case Studies</Link></li>
              <li><Link href="/insights" className="hover:text-white">Insights</Link></li>
              <li><Link href="/careers" className="hover:text-white">Careers</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="kicker text-white/40">Contact</p>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex gap-2.5">
                <Icon.Building className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent-400" />
                <span>1701, Tower-1, Sec-74A, DLF Corporate Greens, Gurugram 122004</span>
              </li>
              <li className="flex gap-2.5">
                <Icon.Smartphone className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent-400" />
                <a href="tel:+919899520000" className="hover:text-white">+91 98995 20000</a>
              </li>
              <li className="flex gap-2.5">
                <Icon.Globe className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent-400" />
                <a href="mailto:ashesh@thrivera.in" className="hover:text-white">ashesh@thrivera.in</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/40 md:flex-row">
          <p>© 2025 Thrivera Staffing Services Pvt. Ltd. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link href="/privacy" className="hover:text-white">Privacy</Link>
            <Link href="/terms" className="hover:text-white">Terms</Link>
            <span className="flex items-center gap-1.5"><Icon.Lock className="h-3 w-3" /> Secure</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}