import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICES, getService } from "@/lib/services";
import { ServiceDetailHero } from "@/components/sections/services/ServiceDetailHero";
import { ServiceDetailBody } from "@/components/sections/services/ServiceDetailBody";
import { ServiceOutcomes } from "@/components/sections/services/ServiceOutcomes";
import { ServiceRelated } from "@/components/sections/services/ServiceRelated";
import { HomeCTA } from "@/components/sections/home/HomeCTA";
import {
  buildBreadcrumbJsonLd,
  buildServiceJsonLd,
  JsonLd,
} from "@/components/seo/JsonLd";

export async function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: service.title,
    description: service.description,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.title} | Thrivera Staffing Services`,
      description: service.description,
      url: `/services/${service.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: `${service.title} | Thrivera Staffing Services`,
      description: service.description,
    },
  };
}

function ServiceDetailFallback() {
  return (
    <div aria-busy="true" aria-label="Loading service details">
      <section className="border-b border-border-default bg-surface-subtle">
        <div className="container-x py-14 md:py-20 lg:py-24">
          <div className="h-4 w-48 animate-pulse rounded bg-border-default" />
          <div className="mt-8 max-w-4xl space-y-4">
            <div className="h-11 w-40 animate-pulse rounded bg-border-default" />
            <div className="h-12 w-3/4 animate-pulse rounded bg-border-default" />
            <div className="h-6 w-1/2 animate-pulse rounded bg-border-default" />
            <div className="h-16 w-2/3 animate-pulse rounded bg-border-default" />
          </div>
        </div>
      </section>
      <section className="bg-surface-page py-20 md:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="h-48 animate-pulse rounded-[24px] bg-surface-subtle lg:col-span-7" />
          <div className="h-48 animate-pulse rounded-[24px] bg-surface-warm lg:col-span-5" />
        </div>
      </section>
    </div>
  );
}

async function ServiceDetails({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = service.relatedSlugs
    .map((s) => getService(s))
    .filter((s): s is NonNullable<typeof s> => !!s);

  return (
    <>
      <JsonLd data={buildServiceJsonLd(service)} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.title, path: `/services/${service.slug}` },
        ])}
      />
      <ServiceDetailHero service={service} />
      <ServiceDetailBody service={service} />
      <ServiceOutcomes service={service} />
      <ServiceRelated related={related} currentTitle={service.title} />
    </>
  );
}

export default function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <>
      <Suspense fallback={<ServiceDetailFallback />}>
        <ServiceDetails params={params} />
      </Suspense>
      <HomeCTA />
    </>
  );
}
