import Image from "next/image";
import { Icon } from "@/components/icons";
import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";
import { getWhatsAppUrl, HQ_ADDRESS, WHATSAPP_DISPLAY } from "@/lib/config/site";
import { OfficeMapLoader } from "./OfficeMapLoader";

export function OfficeCards() {
  const whatsappUrl = getWhatsAppUrl(
    "Hi Thrivera team, I'd like to connect regarding your Gurugram corporate headquarters."
  );

  return (
    <section className="border-t border-border-default bg-surface-subtle py-20 md:py-24">
      <Container>
        <div className="max-w-3xl">
          <Kicker index="03" label="Corporate Headquarters" />
          <h2 className="mt-5 text-[1.875rem] font-normal leading-[1.2] tracking-[-0.02em] text-ink md:text-[2.5rem]">
            Visit our{" "}
            <span className="font-semibold text-navy-900">
              Gurugram headquarters.
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-muted">
            Gurugram HQ · PAN-India Delivery across 28+ states and union
            territories.
          </p>
        </div>

        <div className="mt-12 overflow-hidden rounded-[24px] border border-border-default bg-white card-shadow-md">
          <div className="grid lg:grid-cols-12">
            {/* Left Column (5 cols): Preserved HQ Photo + Details + Actions */}
            <div className="flex flex-col justify-between border-b border-border-default lg:col-span-5 lg:border-b-0 lg:border-r">
              <div>
                <div className="relative aspect-[16/10] overflow-hidden bg-surface-dark">
                  <Image
                    src="/images/corporate-greens.jpg"
                    alt="Modern corporate glass towers at DLF Corporate Greens in Gurugram"
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover transition-transform duration-500 hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(12,31,74,0.22) 0%, rgba(21,26,30,0.72) 100%)",
                    }}
                  />

                  <div className="absolute left-4 top-4 rounded-full bg-surface-dark/85 px-3.5 py-1.5 backdrop-blur-xs">
                    <p className="kicker text-[10px] text-white/95">
                      Corporate Headquarters
                    </p>
                  </div>

                  <div className="absolute bottom-4 left-4 flex items-center gap-2.5 text-white">
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-accent-500 text-white">
                      <Icon.MapPin className="h-4 w-4" />
                    </span>
                    <span className="text-sm font-semibold">
                      Gurugram HQ · PAN-India Delivery
                    </span>
                  </div>
                </div>

                <div className="space-y-5 p-6 md:p-8">
                  <div>
                    <h3 className="text-xl font-bold tracking-tight text-ink">
                      {HQ_ADDRESS.building}
                    </h3>
                    <div className="mt-2 space-y-0.5 text-sm leading-relaxed text-ink-muted">
                      <p>{HQ_ADDRESS.suite}</p>
                      <p>{HQ_ADDRESS.cityLine}</p>
                    </div>
                  </div>

                  <dl className="space-y-3 border-t border-border-subtle pt-5 text-sm">
                    <div className="flex items-start gap-3">
                      <Icon.Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent-600" />
                      <div>
                        <dt className="kicker text-[10px] text-ink-subtle">
                          Visiting Hours
                        </dt>
                        <dd className="mt-0.5 font-medium text-ink">
                          {HQ_ADDRESS.hours}
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Icon.Smartphone className="mt-0.5 h-4 w-4 shrink-0 text-accent-600" />
                      <div>
                        <dt className="kicker text-[10px] text-ink-subtle">
                          Direct Phone
                        </dt>
                        <dd className="mt-0.5">
                          <a
                            href={HQ_ADDRESS.phoneHref}
                            className="font-semibold text-ink transition-colors hover:text-accent-600"
                          >
                            {HQ_ADDRESS.phoneDisplay}
                          </a>
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Icon.Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent-600" />
                      <div>
                        <dt className="kicker text-[10px] text-ink-subtle">
                          Email
                        </dt>
                        <dd className="mt-0.5">
                          <a
                            href={`mailto:${HQ_ADDRESS.email}`}
                            className="font-semibold text-ink transition-colors hover:text-accent-600"
                          >
                            {HQ_ADDRESS.email}
                          </a>
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Icon.MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent-600" />
                      <div>
                        <dt className="kicker text-[10px] text-ink-subtle">
                          WhatsApp Desk
                        </dt>
                        <dd className="mt-0.5">
                          <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-semibold text-ink transition-colors hover:text-accent-600"
                          >
                            {WHATSAPP_DISPLAY}
                          </a>
                        </dd>
                      </div>
                    </div>
                  </dl>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 border-t border-border-subtle bg-surface-subtle/50 px-6 py-5 md:px-8">
                <a
                  href={HQ_ADDRESS.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-[2px] bg-navy-900 px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-navy-800"
                >
                  Get Directions
                  <Icon.ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-[2px] bg-accent-500 px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-accent-600"
                >
                  <Icon.MessageCircle className="h-3.5 w-3.5" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            {/* Right Column (7 cols): Custom Interactive WebGL Vector Map */}
            <div className="relative min-h-[420px] overflow-hidden rounded-b-[23px] lg:col-span-7 lg:min-h-full lg:rounded-b-none lg:rounded-r-[23px]">
              <OfficeMapLoader />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
