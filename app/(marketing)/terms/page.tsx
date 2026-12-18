import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";
import { siteConfig } from "@/lib/config/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Terms and conditions governing use of the Thrivera Staffing Services website, service inquiries, and online career applications.",
  alternates: { canonical: "/terms" },
  openGraph: {
    title: "Terms of Use | Thrivera Staffing Services",
    description:
      "Terms and conditions governing use of the Thrivera Staffing Services website, service inquiries, and career portal.",
    url: "/terms",
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms of Use | Thrivera Staffing Services",
    description:
      "Terms and conditions governing use of the Thrivera Staffing Services website, service inquiries, and career portal.",
  },
};

const CLAUSES = [
  {
    n: "01",
    title: "Acceptance of Terms",
    body: [
      `By accessing or using ${siteConfig.url} (the "Website"), operated by ${siteConfig.legalName} ("Thrivera"), you agree to comply with these Terms of Use and all applicable laws and regulations in India.`,
    ],
  },
  {
    n: "02",
    title: "Informational Purpose & Service Proposals",
    body: [
      "Content published on this Website—including service descriptions, turnaround benchmarks, and statutory support overviews—is provided for general informational purposes. Commercial engagements, SLAs, fee structures, and statutory responsibilities under applicable Indian laws are governed exclusively by formal Master Services Agreements (MSAs) executed between Thrivera and its clients.",
    ],
  },
  {
    n: "03",
    title: "Candidate Submissions & Accuracy",
    body: [
      "Candidates submitting applications through our Careers portal confirm that the personal details, employment history, and resume documents provided are accurate and truthful. Submitting an application does not constitute an assurance or commitment of an interview or offer of employment.",
    ],
  },
  {
    n: "04",
    title: "Acceptable Use",
    body: [
      "You agree not to misuse this Website by attempting automated scraping, submitting fraudulent inquiries or spam, uploading malicious files, bypassing rate limits, or interfering with server availability.",
    ],
  },
  {
    n: "05",
    title: "Intellectual Property",
    body: [
      "All trademarks, logos, brand assets, copy, and design elements displayed on this Website belong to Thrivera Staffing Services Pvt. Ltd. or their respective owners and may not be reproduced without prior written consent.",
    ],
  },
  {
    n: "06",
    title: "Governing Law & Jurisdiction",
    body: [
      `These Terms of Use are governed by the laws of India, with exclusive jurisdiction in the courts of Gurugram, Haryana. For questions regarding these terms, contact us at ${siteConfig.hq.email}.`,
    ],
  },
];

export default function TermsPage() {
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
            <span className="text-ink">Terms of Use</span>
          </nav>

          <div className="mt-8 max-w-3xl">
            <Kicker index="Legal" label="Website Terms" />
            <h1 className="mt-5 text-[2.25rem] font-normal leading-[1.12] tracking-[-0.025em] text-ink sm:text-[3rem]">
              Terms of{" "}
              <span className="font-bold text-navy-900">Use</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              Please review the terms governing access to the Thrivera Staffing
              Services website, corporate inquiry forms, and careers portal.
            </p>
            <p className="mt-3 text-xs font-semibold uppercase tracking-[0.12em] text-ink-subtle">
              Last updated: December 2026 · Gurugram, Haryana
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-surface-page py-16 md:py-20">
        <Container>
          <div className="mx-auto max-w-3xl space-y-6">
            {CLAUSES.map((clause) => (
              <article
                key={clause.n}
                className="rounded-[20px] border border-border-default bg-white p-7 card-shadow-sm md:p-8"
              >
                <div className="flex items-baseline gap-3">
                  <span className="tabular text-xs font-bold text-accent-600">
                    {clause.n}
                  </span>
                  <h2 className="text-xl font-bold tracking-tight text-ink">
                    {clause.title}
                  </h2>
                </div>
                <div className="mt-4 space-y-3 text-sm leading-[1.75] text-ink-muted md:text-[15px]">
                  {clause.body.map((paragraph, idx) => (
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
