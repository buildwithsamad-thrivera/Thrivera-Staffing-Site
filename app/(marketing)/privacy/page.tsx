import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";
import { siteConfig } from "@/lib/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Thrivera Staffing Services Pvt. Ltd. collects, stores, protects, and processes business inquiry data and candidate applications under applicable Indian data protection standards.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: "Privacy Policy | Thrivera Staffing Services",
    description:
      "How Thrivera Staffing Services handles corporate inquiries, candidate resumes, private storage, and DPDP rights.",
    url: "/privacy",
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | Thrivera Staffing Services",
    description:
      "How Thrivera Staffing Services handles corporate inquiries, candidate resumes, private storage, and DPDP rights.",
  },
};

const SECTIONS = [
  {
    n: "01",
    title: "Information We Collect",
    body: [
      "When you submit an inquiry through our Contact Us form, we collect your full name, company name, work email address, mobile number, service interest, optional city/location and estimated headcount, message details, and campaign attribution parameters (such as UTM tags and source page).",
      "When you apply for an open role or join our talent pool via the Careers page, we collect your full name, mobile number, email address, resume document (PDF, DOC, or DOCX), optional city, experience, LinkedIn profile URL, preferred function, and cover note.",
    ],
  },
  {
    n: "02",
    title: "Purpose of Processing",
    body: [
      "Corporate inquiry details are processed strictly to evaluate your staffing, payroll, or workforce support requirements, assign a specialist from our Gurugram headquarters or regional delivery team, and respond with a tailored proposal.",
      "Candidate profiles and resumes are reviewed exclusively for evaluating suitability against active and upcoming opportunities at Thrivera or client mandates, scheduling interviews, and maintaining lawful recruitment records.",
    ],
  },
  {
    n: "03",
    title: "Private Storage & Security Safeguards",
    body: [
      "All website submissions are transmitted over HTTPS and proxied through server-side API routes before entering our enterprise ERP environment. Uploaded resumes are stored as private, access-controlled files—never exposed on public directories or unauthenticated URLs.",
      "We enforce strict role-based access control, rate limiting, and audit logging to safeguard your information against unauthorized access, disclosure, or misuse.",
    ],
  },
  {
    n: "04",
    title: "Data Retention & Non-Sharing Commitment",
    body: [
      "We do not sell, rent, or trade your personal or business contact details to third-party marketers or lead brokers. Information is retained only for as long as necessary to fulfill the stated purpose, meet applicable Indian laws and data protection standards, or honor your active relationship with Thrivera.",
    ],
  },
  {
    n: "05",
    title: "Your Rights Under the DPDP Act, 2023",
    body: [
      "Under India's Digital Personal Data Protection (DPDP) Act, 2023, you have the right to request access to the personal data you have shared with us, seek correction or updating of inaccurate details, withdraw consent for future communication, or request erasure of your records (subject to applicable Indian laws and data protection standards).",
    ],
  },
  {
    n: "06",
    title: "Privacy Contact & Grievance Redressal",
    body: [
      `To exercise your data protection rights, request deletion of a submitted resume or inquiry, or raise a privacy question, please contact our team at ${siteConfig.hq.email} or write to ${siteConfig.legalName}, ${siteConfig.hq.suite}, ${siteConfig.hq.building}, ${siteConfig.hq.cityLine}.`,
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <section className="border-b border-border-default bg-surface-subtle">
        <Container className="py-14 md:py-20">
          <nav
            className="flex items-center gap-2 text-xs font-medium text-ink-muted"
            aria-label="Breadcrumb"
          >
            <Link href="/" className="transition-colors hover:text-navy-900">
              Home
            </Link>
            <span>/</span>
            <span className="text-ink">Privacy Policy</span>
          </nav>

          <div className="mt-8 max-w-3xl">
            <Kicker index="Legal" label="Privacy & Data Protection" />
            <h1 className="mt-5 text-[2.25rem] font-normal leading-[1.12] tracking-[-0.025em] text-ink sm:text-[3rem]">
              Privacy{" "}
              <span className="font-bold text-navy-900">Policy</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              {siteConfig.legalName} respects the confidentiality of every
              client inquiry and candidate application entrusted to us.
            </p>
            <p className="mt-3 text-xs font-semibold uppercase tracking-[0.12em] text-ink-subtle">
              Last updated: December 2026 · Applicable across India
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-surface-page py-16 md:py-20">
        <Container>
          <div className="mx-auto max-w-3xl space-y-6">
            {SECTIONS.map((sec) => (
              <article
                key={sec.n}
                className="rounded-[20px] border border-border-default bg-white p-7 card-shadow-sm md:p-8"
              >
                <div className="flex items-baseline gap-3">
                  <span className="tabular text-xs font-bold text-accent-600">
                    {sec.n}
                  </span>
                  <h2 className="text-xl font-bold tracking-tight text-ink">
                    {sec.title}
                  </h2>
                </div>
                <div className="mt-4 space-y-3 text-sm leading-[1.75] text-ink-muted md:text-[15px]">
                  {sec.body.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
