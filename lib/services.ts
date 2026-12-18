import type { ComponentType } from "react";
import { Icon } from "@/components/icons";

type IconType = ComponentType<{ className?: string }>;

export type Service = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  overview: string[];
  highlights: string[];
  deliverables: string[];
  outcomes: { k: string; v: string }[];
  process: { n: string; t: string; d: string }[];
  icon: IconType;
  relatedSlugs: string[];
};

export const SERVICES: Service[] = [
  {
    slug: "workforce-staffing",
    title: "Workforce Staffing Solutions",
    tagline: "Flexible staffing for changing business demands.",
    description:
      "Flexible staffing models designed to meet changing business demands with structured processes and high productivity.",
    overview: [
      "Our staffing models are built around your operating rhythm — whether you need a lean team for a short-term project, a seasonal spike covered in weeks, or a distributed workforce deployed across multiple locations.",
      "Every engagement runs on a structured operational framework. Contracts, payroll administration, statutory documentation coordination, and attendance are managed systematically in alignment with your internal HR policies.",
    ],
    highlights: [
      "Contract, temp-to-hire, and project-based models",
      "PAN-India deployment capability",
      "Structured statutory documentation support",
      "Dedicated account manager",
    ],
    deliverables: [
      "Contract staffing and temp-to-hire deployment",
      "Bulk and project-based hiring at scale",
      "PAN-India sourcing, screening, and onboarding",
      "Statutory documentation coordination — CLRA, EPF, ESIC, Minimum Wages",
      "Payroll processing and full & final settlements",
      "24×7 helpdesk with senior escalation",
    ],
    outcomes: [
      { k: "48h", v: "Kick-off to first shortlist" },
      { k: "Structured", v: "Process governance" },
      { k: "PAN", v: "India delivery" },
    ],
    process: [
      { n: "01", t: "Discovery",  d: "Understand role profiles, volumes, locations, and operating rhythm." },
      { n: "02", t: "Design",     d: "Agree staffing model, documentation scope, and SLAs in writing." },
      { n: "03", t: "Deploy",     d: "Sourcing, screening, and structured onboarding at scale." },
      { n: "04", t: "Manage",     d: "Ongoing payroll coordination, documentation, and governance reporting." },
    ],
    icon: Icon.Users,
    relatedSlugs: ["permanent-hiring", "workforce-outsourcing", "rpo-outsourcing"],
  },
  {
    slug: "permanent-hiring",
    title: "Permanent Hiring Solutions",
    tagline: "Strategic talent acquisition for the long term.",
    description:
      "Strategic talent acquisition for long-term roles, supporting the right cultural and skill fit for sustained business growth.",
    overview: [
      "Permanent hires shape culture, capability, and long-term execution — every hire carries that weight. We treat permanent hiring as a strategic function, not a sourcing exercise.",
      "Our team combines deep role discovery, targeted sourcing, structured assessment, and offer-stage support to deliver stronger shortlists and higher joining ratios — from mid-management to senior leadership roles.",
    ],
    highlights: [
      "Mid-management to senior leadership",
      "Structured assessment and shortlisting",
      "Cultural and skill-fit focus",
      "Joining-ratio follow-through",
    ],
    deliverables: [
      "Role and competency discovery with hiring managers",
      "Targeted sourcing across active and passive candidates",
      "Structured screening and assessment",
      "Client interview coordination and scheduling",
      "Offer negotiation and candidate follow-through",
      "Post-joining check-ins and replacement support",
    ],
    outcomes: [
      { k: "1:3", v: "Minimum CV-to-vacancy ratio" },
      { k: "3–5", v: "Day shortlist TAT" },
      { k: "PAN", v: "India delivery" },
    ],
    process: [
      { n: "01", t: "Brief",    d: "Deep intake with the hiring manager and key stakeholders." },
      { n: "02", t: "Source",   d: "Targeted search across active and passive talent." },
      { n: "03", t: "Select",   d: "Assessment, shortlist, and interview coordination." },
      { n: "04", t: "Onboard",  d: "Offer, negotiation, and joining follow-through." },
    ],
    icon: Icon.UserCheck,
    relatedSlugs: ["rpo-outsourcing", "workforce-staffing", "compliance-advisory"],
  },
  {
    slug: "payroll-compliance",
    title: "Payroll & Statutory Support",
    tagline: "Accurate, transparent, process-driven payroll.",
    description:
      "Accurate, transparent, and structured payroll management supported by dedicated statutory documentation specialists.",
    overview: [
      "We run payroll for distributed workforces across India — from a focused office team to large field forces spread across multiple states.",
      "Every cycle includes coordination for PF, ESIC, TDS, LWF, and Professional Tax filings, digital payslips, and structured documentation — supported by our centralized operations team in coordination with your HR and finance stakeholders.",
    ],
    highlights: [
      "PF, ESIC, TDS, LWF, and Professional Tax",
      "Digital payslips and Form 16",
      "Structured payroll documentation",
      "Centralized operations team",
    ],
    deliverables: [
      "Monthly payroll processing and salary disbursement",
      "PF, ESIC, TDS, LWF, and Professional Tax filing coordination",
      "Digital payslips, Form 16, and ledger reports",
      "Investment declarations and reimbursement processing",
      "Full & final settlements within TAT",
      "Regulatory updates, documentation, and review support",
    ],
    outcomes: [
      { k: "Structured", v: "Payroll governance" },
      { k: "On-time", v: "Every payroll cycle" },
      { k: "PAN", v: "India coverage" },
    ],
    process: [
      { n: "01", t: "Onboard",    d: "Employee data migration and payroll structure setup." },
      { n: "02", t: "Configure",  d: "CTC structures, statutory setup, and approval workflows." },
      { n: "03", t: "Process",    d: "Monthly payroll run, disbursement, and payslip delivery." },
      { n: "04", t: "File",       d: "Statutory filing coordination, challans, and documentation records." },
    ],
    icon: Icon.FileCheck,
    relatedSlugs: ["compliance-advisory", "digital-hr", "workforce-staffing"],
  },
  {
    slug: "rpo-outsourcing",
    title: "RPO & Workforce Outsourcing",
    tagline: "Your recruitment engine, fully outsourced.",
    description:
      "End-to-end recruitment and workforce outsourcing solutions to reduce hiring costs and improve operational efficiency.",
    overview: [
      "Our RPO model takes ownership of the recruitment lifecycle — from requisition intake to joining — through dedicated recruiters, sourcing teams, and hiring analytics, all under one accountable roof.",
      "Organizations use RPO to reduce cost-per-hire, improve hiring velocity, and add recruitment capacity quickly without building internal teams from scratch.",
    ],
    highlights: [
      "End-to-end recruitment lifecycle",
      "Dedicated recruiter and sourcing pods",
      "Hiring analytics and MIS",
      "Cost-per-hire and TAT reduction",
    ],
    deliverables: [
      "Requisition intake and workforce planning",
      "Dedicated recruiter and sourcing teams",
      "Screening, assessment, and shortlist delivery",
      "Interview coordination and offer management",
      "Hiring analytics and MIS dashboards",
      "Employer branding and candidate experience",
    ],
    outcomes: [
      { k: "On-demand", v: "Recruitment capacity" },
      { k: "MIS", v: "Hiring dashboards" },
      { k: "PAN", v: "India delivery" },
    ],
    process: [
      { n: "01", t: "Assess",  d: "Review hiring volume, funnel, and cost structure." },
      { n: "02", t: "Design",  d: "Define RPO scope, team structure, and SLAs." },
      { n: "03", t: "Operate", d: "Day-to-day recruitment ownership with weekly reviews." },
      { n: "04", t: "Report",  d: "Monthly analytics, cost-per-hire, and quality-of-hire reviews." },
    ],
    icon: Icon.Globe,
    relatedSlugs: ["workforce-staffing", "permanent-hiring", "workforce-outsourcing"],
  },
  {
    slug: "digital-hr",
    title: "Digital HR Services – Onboarding & HRMS",
    tagline: "Digital onboarding and HRMS, end to end.",
    description:
      "Technology-driven onboarding and HRMS solutions for seamless workforce lifecycle management.",
    overview: [
      "Our digital onboarding platform replaces paper files and email chains with a single, OTP-verified flow — from document upload to appointment letter.",
      "The in-house HRMS then runs the day-to-day: attendance, leave, payroll inputs, and employee self-service, giving HR and employees real-time visibility and control.",
    ],
    highlights: [
      "OTP-verified digital onboarding",
      "In-house HRMS platform",
      "Employee self-service portal",
      "Real-time visibility and control",
    ],
    deliverables: [
      "Digital onboarding with Aadhaar/PAN verification",
      "In-house HRMS with role-based access",
      "Employee self-service (ESS) portal",
      "Attendance, leave, and shift management",
      "Payroll input capture and approval workflows",
      "HR operations and analytics dashboards",
    ],
    outcomes: [
      { k: "Paperless", v: "Onboarding lifecycle" },
      { k: "Real-time", v: "Workforce visibility" },
      { k: "Mobile", v: "Employee self-service" },
    ],
    process: [
      { n: "01", t: "Scope",     d: "Understand current HR processes and integration needs." },
      { n: "02", t: "Configure", d: "Set up HRMS modules, workflows, and user roles." },
      { n: "03", t: "Migrate",   d: "Import employee data and configure policies." },
      { n: "04", t: "Go-live",   d: "Training, launch, and ongoing support." },
    ],
    icon: Icon.Smartphone,
    relatedSlugs: ["payroll-compliance", "compliance-advisory", "workforce-staffing"],
  },
  {
    slug: "workforce-outsourcing",
    title: "Workforce Outsourcing Solutions",
    tagline: "End-to-end workforce deployment and management.",
    description:
      "End-to-end workforce deployment and management for improved operational efficiency.",
    overview: [
      "When your operations depend on people being in the right place, at the right time, with disciplined execution — you need a partner, not a vendor.",
      "We coordinate key operational stages across the workforce lifecycle: deployment, site supervision, attendance, payroll administration, and statutory documentation support — with SLAs, structured reporting, and senior escalation built in.",
    ],
    highlights: [
      "Full workforce lifecycle coordination",
      "Site supervision and management",
      "Defined SLAs and reporting",
      "Structured documentation support",
    ],
    deliverables: [
      "End-to-end workforce deployment and planning",
      "On-site supervision and management",
      "Attendance, shift, and productivity management",
      "Payroll processing and statutory documentation support",
      "SLA-based delivery and MIS reporting",
      "Senior escalation and governance reviews",
    ],
    outcomes: [
      { k: "Single", v: "Accountable partner" },
      { k: "SLA", v: "Based delivery" },
      { k: "Structured", v: "Delivery governance" },
    ],
    process: [
      { n: "01", t: "Scope",    d: "Define workforce scope, sites, and delivery expectations." },
      { n: "02", t: "Mobilize", d: "Recruit, onboard, and deploy the workforce." },
      { n: "03", t: "Operate",  d: "Day-to-day supervision, attendance, and payroll." },
      { n: "04", t: "Review",   d: "Monthly SLA reviews and continuous improvement." },
    ],
    icon: Icon.Briefcase,
    relatedSlugs: ["workforce-staffing", "payroll-compliance", "rpo-outsourcing"],
  },
  {
    slug: "compliance-advisory",
    title: "Statutory Advisory & Labour Law Support",
    tagline: "Operational advisory and documentation coordination.",
    description:
      "Advisory and documentation support to assist your HR and legal teams with regulatory processes.",
    overview: [
      "Labour regulations are complex and evolve frequently. Our advisory team provides a single, experienced point of contact to assist with documentation and process coordination across your workforce engagements.",
      "We support your HR and legal teams across CLRA, EPF, ESIC, Minimum Wages, Payment of Wages, Bonus, and other applicable statutes — facilitating registers, documentation reviews, and administrative coordination.",
    ],
    highlights: [
      "CLRA, EPF, ESIC, Minimum Wages",
      "Periodic documentation reviews",
      "Register and record facilitation",
      "Notice and coordination support",
    ],
    deliverables: [
      "Statutory advisory support across central and state labour laws",
      "Periodic documentation reviews and gap assessments",
      "Coordination and maintenance support for statutory registers and records",
      "Administrative support for labour law notices and inquiries",
      "HR policy review and documentation support",
      "Quarterly status summaries for internal HR and legal teams",
    ],
    outcomes: [
      { k: "Structured", v: "Documentation support" },
      { k: "Quarterly", v: "Status summaries" },
      { k: "PAN", v: "India coverage" },
    ],
    process: [
      { n: "01", t: "Assess",  d: "Review current documentation workflows and operational gaps." },
      { n: "02", t: "Advise",  d: "Share a prioritized advisory roadmap with your HR and legal teams." },
      { n: "03", t: "Coordinate", d: "Facilitate documentation, filing inputs, and process updates." },
      { n: "04", t: "Support", d: "Ongoing status reporting and regulatory update briefings." },
    ],
    icon: Icon.Scale,
    relatedSlugs: ["payroll-compliance", "workforce-staffing", "digital-hr"],
  },
];

export function getService(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}