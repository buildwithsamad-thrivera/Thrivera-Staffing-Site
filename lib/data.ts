import { Icon } from "@/components/icons";

export const NAV_LINKS = [
  { href: "#services",   label: "Services" },
  { href: "#process",    label: "Process" },
  { href: "#industries", label: "Industries" },
  { href: "#payroll",    label: "Payroll" },
  { href: "#governance", label: "Governance" },
  { href: "#why-us",     label: "Why Us" },
];

export const TRUST_LOGOS = [
  "Mitsubishi Electric", "Carrier", "Midea", "Daikin", "Blue Star",
  "O General", "Electrolux", "Blowhot", "Britannia", "Paras",
  "Tata Consumer Products", "Tata Communications", "Airtel Business",
  "HP", "Kaff", "Lenovo", "Dell",
];

export const STATS = [
  { value: 14, suffix: "+",  label: "Years of Excellence" },
  { value: 500, suffix: "+", label: "Enterprise Clients" },
  { value: 85, suffix: "+",  label: "Enterprise Engagements" },
  { value: 24, suffix: "/7", label: "Senior Support" },
];

export const SERVICES = [
  { icon: Icon.Users,      title: "Recruitment Solutions",   desc: "End-to-end recruitment for large enterprises, SMBs, channel partners, B2C and retail — delivering qualified leads and sales closure across sectors.", tag: "Talent" },
  { icon: Icon.Briefcase,  title: "Staffing & Payroll",      desc: "Managed staffing programs with structured operational governance, payroll processing, statutory documentation support, and full & final settlements within TAT.", tag: "Managed" },
  { icon: Icon.Target,     title: "Sales & Marketing",       desc: "Field sales, tele-services, trade marketing, channel activation, BTL events, and retail audits to drive measurable business growth.", tag: "Growth" },
  { icon: Icon.FileCheck,  title: "Payroll & Support",       desc: "Structured operational framework with a centralized support department. Online pay slips, Form 16, and timely statutory filing coordination.", tag: "Trust" },
  { icon: Icon.Smartphone, title: "Digital Onboarding",      desc: "Paperless, OTP-verified onboarding with Aadhaar/PAN validation, UAN-linked document upload, and auto-mailer offer letters.", tag: "Digital" },
  { icon: Icon.Headphones, title: "24×7 Helpdesk",           desc: "Web, telephonic, and email helpdesk plus a senior management escalation channel — accessible round the clock for every client.", tag: "Support" },
];

export const WHY_DIFFERENT = [
  { icon: Icon.UserCheck, title: "Key Account Management",   desc: "Dedicated resources and a scientific approach for each account." },
  { icon: Icon.Scale,     title: "Transparent & Flexible",   desc: "Flexible rates with complete transparency — built to earn long-term trust." },
  { icon: Icon.Target,    title: "Resolution & Result Driven", desc: "We understand manpower deeply and resolve issues with focused execution." },
  { icon: Icon.Gauge,     title: "Technology & Innovation",  desc: "A dedicated IT team building customised partner solutions." },
  { icon: Icon.Shield,    title: "Structured Governance",   desc: "Standardized processes and documentation support across PAN-India engagements." },
  { icon: Icon.Zap,       title: "Speed You Can Rely On",    desc: "Executive mandates closed in as fast as 3 working days." },
];

export const PROCESS_STEPS = [
  { step: "01", title: "Requisition Management", items: ["Understanding Client Requirement", "Manpower Planning", "Job Description Finalization", "Approvals & Mandates", "Resource Allocation", "Kick-off Meeting"] },
  { step: "02", title: "Sourcing & Selection",   items: ["Vacancy to Applicant Ratio", "Minimum 1:3 Selection Processes", "Screening & Shortlisting", "Client Interviews"] },
  { step: "03", title: "Induction & Deployment", items: ["Induction / Training", "On-boarding", "Coordination & Administration", "Training Handover"] },
];

export const TIMELINES = [
  { volume: "5 – 10",  tat: "3 – 5",  label: "Resources", tatLabel: "Working Days" },
  { volume: "10 – 50", tat: "5 – 7",  label: "Resources", tatLabel: "Working Days" },
  { volume: "50+",     tat: "7 – 10", label: "Resources", tatLabel: "Working Days" },
];

export const PAYROLL_HIGHLIGHTS = [
  { icon: Icon.Layout,     title: "ESS / HRSS Portal",     desc: "True SaaS-based online portal for Employee (ESS) and Client (CSS) self-services." },
  { icon: Icon.Smartphone, title: "Mobile App",            desc: "Native mobile app with workflow tool for input capture from any location." },
  { icon: Icon.FileCheck,  title: "Online Declarations",   desc: "Digital submission of investment declarations, reimbursements, HRA and other income." },
  { icon: Icon.CreditCard, title: "Payroll Processing",    desc: "CTC reimbursement, PF capping to minimise cost, and full & final settlements." },
  { icon: Icon.FileText,   title: "Statutory Filing Support", desc: "TDS, PF (ECR), P. Tax, ESIC (Crystal), LWF and minimum wages reporting coordination." },
  { icon: Icon.Headphones, title: "Helpdesk & Audit",      desc: "Web, telephonic and email helpdesk with full audit and inspection support." },
];

export const COMPLIANCE_ACTS = [
  "Contract Labour (Regulation & Abolition) Act, 1970",
  "Employee Provident Fund Act, 1925",
  "Employee State Insurance Act, 1948",
  "Payment of Wages Act, 1936",
  "Minimum Wages Act, 1948",
  "Payment of Bonus Act, 1965",
];

export const COMPLIANCE_OUTCOMES = [
  { icon: Icon.Shield,     text: "Structured Documentation" },
  { icon: Icon.TrendingUp, text: "Process Transparency" },
  { icon: Icon.FileCheck,  text: "Timely Updates & Reporting" },
  { icon: Icon.Users,      text: "Stronger Governance" },
];

export const STAFFING_VALUE = [
  "Addresses need for just-in-time workforce",
  "Dedicated HR SPOC on every 500 headcount",
  "Robust onboarding process for new joiners",
  "Established processes for on-time payouts",
  "Exit interviews to track attrition trends",
  "F&F settlements within TAT of 30 days",
  "24×7 senior management escalation",
];

export const END_TO_END_STAFFING = [
  "Recruitment", "On-boarding & Induction", "Statutory Documentation",
  "Attendance & Payroll", "Salary Remittance",
  "Reimbursement & Incentive Payout", "Exit Management",
];

export const DIGITAL_FEATURES = [
  { icon: Icon.Shield,     title: "End-to-End Digital Assistance", desc: "Digital support throughout the employee lifecycle via self-service portal." },
  { icon: Icon.Clock,      title: "Accurate & Timely Processing", desc: "Defined-date salary processing with structured accuracy and documentation." },
  { icon: Icon.FileText,   title: "Documents at Fingertips",    desc: "Salary slips, Form-16, joining letters, and statutory record docs." },
  { icon: Icon.CreditCard, title: "ESIC Medical Card",          desc: "ESIC medical card available directly on the employee portal." },
  { icon: Icon.Smartphone, title: "Automated Communication",    desc: "Offer and appointment letters via auto-mailer." },
  { icon: Icon.Headphones, title: "24×7 Accessible Support",    desc: "Senior management team on hand around the clock." },
];

export const INDUSTRIES = [
  { name: "Technology & Durables",       partners: ["Mitsubishi Electric", "Carrier", "Midea", "Carrier Midea India"], icon: Icon.Zap },
  { name: "FMCG & Consumer Products",    partners: ["Blowhot", "Britannia", "Paras", "Tata Consumer Products"],         icon: Icon.Users },
  { name: "Home Appliances & HVAC",      partners: ["Daikin", "Blue Star", "O General", "Electrolux"],                 icon: Icon.Building },
  { name: "Automotive & Mobility",       partners: ["Leads/Sales Closure", "Inside Sales", "Partner Management"],     icon: Icon.Gauge },
  { name: "Telecom & Digital Services",  partners: ["Tata Communications", "Tata Tele Business", "Airtel Business", "Astro"], icon: Icon.Globe },
  { name: "IT & Electronics",            partners: ["HP", "Kaff", "Lenovo", "Dell"],                                   icon: Icon.Layout },
];

export const GOVERNANCE = [
  { level: "Strategic Level",   cadence: "Quarterly",       desc: "Overall leadership from Executive Management ensuring strategic value delivery.", activities: ["Relationship Review", "Strategic Roadmap", "Program Review"] },
  { level: "Engagement Level",  cadence: "Monthly",         desc: "Monthly checkpoint to ensure progress against overall objectives.",              activities: ["Delivery Review", "Change Control", "Planning", "Issue Resolution"] },
  { level: "Operational Level", cadence: "Weekly Meetings", desc: "Metrics ensuring consistent day-to-day delivery and continuous improvement.",     activities: ["Delivery Review", "Issue Resolution", "Process Alignment", "Continuous Improvement"] },
];

export const BACKEND_TEAM = [
  { icon: Icon.Shield,     title: "Documentation", desc: "Statutory record coordination & support" },
  { icon: Icon.CreditCard, title: "Payroll",    desc: "Accurate & timely payroll processing" },
  { icon: Icon.Headphones, title: "Helpdesk",   desc: "Timely support & query resolution" },
  { icon: Icon.Layout,     title: "Technology", desc: "Robust systems & digital innovation" },
];

export const FRONTEND_REGIONS = ["North", "East", "South", "West"];

export const CLIENT_STRUCTURE = ["Associate", "Branch Manager", "Regional Head", "Top Management"];

export const TESTIMONIALS = [
  { quote: "Thrivera transformed our pan-India field-force operations. Their 1:3 sourcing ratio and TAT discipline are unmatched.", name: "Operations Director", company: "Leading HVAC Brand" },
  { quote: "Structured statutory documentation support with zero escalations. The ESS portal alone saved our HR team hundreds of hours.", name: "Head of HR", company: "FMCG Major" },
  { quote: "From hiring to payroll to F&F — a single accountable partner. Extremely rare in the staffing industry.", name: "VP Sales", company: "Telecom Enterprise" },
];

export const FAQS = [
  { q: "What is Thrivera's typical turnaround time for executive mandates?", a: "For executive roles, we deliver 5–10 resources in 3–5 working days, 10–50 resources in 5–7 working days, and 50+ resources in 7–10 working days — subject to role complexity." },
  { q: "How do you support statutory documentation across states?", a: "We operate a centralized statutory support desk that coordinates with your internal HR and legal teams alongside periodic internal reviews. Documentation and filing inputs cover applicable central and state acts — CLRA, EPF, ESIC, Minimum Wages, Bonus, and more." },
  { q: "Is your onboarding process fully digital?", a: "Yes. Our E-Onboarding is OTP-verified through the UAN-registered mobile number, supports Aadhaar & PAN validation, and issues offer and appointment letters through an automated mailer." },
  { q: "Do you provide employee self-service tools?", a: "Absolutely. Every associate gets access to a SaaS-based ESS/HRSS portal plus a native mobile app for salary slips, Form-16, attendance, reimbursements, and leave management." },
  { q: "What industries do you serve?", a: "We serve Technology & Durables, FMCG, Home Appliances & HVAC, Automotive & Mobility, Telecom & Digital Services, and IT & Electronics — with credentials across Indian and MNC clients." },
];