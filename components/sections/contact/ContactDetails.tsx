import { Icon } from "@/components/icons";
import { Kicker } from "@/components/ui/Kicker";
import { getWhatsAppUrl, HQ_ADDRESS, WHATSAPP_DISPLAY } from "@/lib/config/site";

const CHANNELS = [
  {
    icon: Icon.Smartphone,
    label: "Call us",
    value: HQ_ADDRESS.phoneDisplay,
    href: HQ_ADDRESS.phoneHref,
    sub: HQ_ADDRESS.hours,
  },
  {
    icon: Icon.Mail,
    label: "Email us",
    value: HQ_ADDRESS.email,
    href: `mailto:${HQ_ADDRESS.email}`,
    sub: "We respond within 48 hours",
  },
  {
    icon: Icon.MessageCircle,
    label: "WhatsApp",
    value: WHATSAPP_DISPLAY,
    href: getWhatsAppUrl(
      "Hi Thrivera team, I have a quick workforce / staffing inquiry."
    ),
    sub: "Chat with our team · immediate reply",
  },
];

export function ContactDetails() {
  return (
    <div className="space-y-6">
      <div>
        <Kicker index="02" label="Reach Us Directly" />
        <h2 className="mt-5 text-2xl font-normal leading-tight tracking-tight text-ink md:text-3xl">
          Prefer to <span className="font-semibold text-navy-900">talk?</span>
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-ink-muted">
          Call, email, or message us on WhatsApp — whichever is easiest for you.
        </p>
      </div>

      <div className="space-y-3.5">
        {CHANNELS.map((c) => {
          const I = c.icon;
          return (
            <a
              key={c.label}
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="group flex items-start gap-4 rounded-[16px] border border-border-default bg-surface-subtle p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-navy-900/30 hover:bg-white hover:card-shadow-sm"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[10px] bg-navy-900 text-white transition-colors group-hover:bg-accent-500">
                <I className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="kicker text-[10px] text-ink-muted">{c.label}</p>
                <p className="mt-1 truncate text-sm font-bold text-ink">
                  {c.value}
                </p>
                <p className="mt-0.5 text-xs text-ink-muted">{c.sub}</p>
              </div>
              <Icon.ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-ink-subtle transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-600" />
            </a>
          );
        })}
      </div>

      <div className="rounded-[16px] border border-accent-500/25 bg-accent-50 p-5">
        <div className="flex items-start gap-3">
          <Icon.Clock className="mt-0.5 h-5 w-5 shrink-0 text-accent-600" />
          <div>
            <p className="text-sm font-bold text-ink">48-hour response</p>
            <p className="mt-1 text-xs leading-relaxed text-ink-muted">
              Every enquiry is reviewed by a senior team member and answered
              with a tailored, no-obligation proposal.
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-start gap-3 text-xs text-ink-muted">
        <Icon.Lock className="mt-0.5 h-4 w-4 shrink-0 text-accent-600" />
        <p>
          Your information is confidential. We do not share your details with
          third parties.
        </p>
      </div>
    </div>
  );
}
