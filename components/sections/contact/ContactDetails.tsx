import { Icon } from "@/components/icons";
import { Kicker } from "@/components/ui/Kicker";

const CHANNELS = [
  {
    icon: Icon.Smartphone,
    label: "Call us",
    value: "+91 00000 00000",
    href: "tel:+910000000000",
    sub: "Mon–Sat · 9:30 am – 7:00 pm IST",
  },
  {
    icon: Icon.Mail,
    label: "Email us",
    value: "info@thrivera.in",
    href: "mailto:info@thrivera.in",
    sub: "We respond within 48 hours",
  },
  {
    icon: Icon.MessageCircle,
    label: "WhatsApp",
    value: "Chat with our team",
    href: "https://wa.me/910000000000",
    sub: "Quick questions, immediate reply",
  },
];

export function ContactDetails() {
  return (
    <div className="space-y-6">
      <div>
        <Kicker index="02" label="Reach Us Directly" />
        <h2 className="mt-5 text-2xl font-black leading-tight tracking-tight text-navy-900 md:text-3xl">
          Prefer to talk?
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-navy-900/65">
          Call, email, or message us on WhatsApp — whichever is easiest for you.
        </p>
      </div>

      {/* Channels */}
      <div className="space-y-3">
        {CHANNELS.map((c) => {
          const I = c.icon;
          return (
            <a
              key={c.label}
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="group flex items-start gap-4 rounded-lg border border-navy-900/10 bg-white p-4 transition-all hover:-translate-y-0.5 hover:border-navy-900/20 hover:shadow-lift"
            >
              <span className="grid h-11 w-11 flex-shrink-0 place-items-center rounded-md bg-navy-900 text-white transition-transform group-hover:-translate-y-0.5">
                <I className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="kicker text-[.55rem] text-navy-900/50">{c.label}</p>
                <p className="mt-1 truncate text-sm font-bold text-navy-900">
                  {c.value}
                </p>
                <p className="mt-0.5 text-xs text-navy-900/55">{c.sub}</p>
              </div>
              <Icon.ArrowUpRight className="ml-auto h-4 w-4 flex-shrink-0 text-navy-900/25 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-600" />
            </a>
          );
        })}
      </div>

      {/* Response promise */}
      <div className="rounded-lg border border-accent-500/20 bg-accent-500/5 p-5">
        <div className="flex items-start gap-3">
          <Icon.Clock className="mt-0.5 h-5 w-5 flex-shrink-0 text-accent-600" />
          <div>
            <p className="text-sm font-bold text-navy-900">48-hour response</p>
            <p className="mt-1 text-xs leading-relaxed text-navy-900/65">
              Every enquiry is reviewed by a senior team member and answered
              with a tailored, no-obligation proposal.
            </p>
          </div>
        </div>
      </div>

      {/* Confidentiality note */}
      <div className="flex items-start gap-3 text-xs text-navy-900/55">
        <Icon.Lock className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent-600" />
        <p>
          Your information is confidential. We do not share your details with
          third parties.
        </p>
      </div>
    </div>
  );
}