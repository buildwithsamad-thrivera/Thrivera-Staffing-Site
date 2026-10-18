import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICES, getService } from "@/lib/services";
import { ServiceDetailHero } from "@/components/sections/services/ServiceDetailHero";
import { ServiceDetailBody } from "@/components/sections/services/ServiceDetailBody";
import { ServiceOutcomes } from "@/components/sections/services/ServiceOutcomes";
import { ServiceRelated } from "@/components/sections/services/ServiceRelated";
import { HomeCTA } from "@/components/sections/home/HomeCTA";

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
  if (!service) return { title: "Service not found" };
  return {
    title: service.title,
    description: service.description,
  };
}

export default async function ServiceDetailPage({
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
      <ServiceDetailHero service={service} />
      <ServiceDetailBody service={service} />
      <ServiceOutcomes service={service} />
      <ServiceRelated related={related} currentTitle={service.title} />
      <HomeCTA />
    </>
  );
}