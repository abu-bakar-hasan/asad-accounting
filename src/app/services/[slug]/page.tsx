import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { JsonLd } from "@/components/shared/json-ld";
import { ServiceDetailView } from "@/features/services/components/service-detail-view";
import {
  getAllServices,
  getServiceBySlug,
  getCategoryById,
  getServicesByCategory,
} from "@/features/services/utils/get-service";
import { createPageMetadata } from "@/lib/metadata";
import { buildServiceDetailGraph } from "@/lib/structured-data";

export async function generateStaticParams() {
  const services = getAllServices();
  return services.map((s) => ({
    slug: s.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: "Service Not Found",
      robots: { index: false, follow: false },
    };
  }

  return createPageMetadata({
    title: service.seoTitle || `${service.title} in Pakur, Jharkhand`,
    description: service.seoDescription || service.description,
    path: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const category = getCategoryById(service.category);
  const relatedServices = getServicesByCategory(service.category)
    .filter((item) => item.slug !== service.slug)
    .slice(0, 4);
  const schema = buildServiceDetailGraph(service, category);

  return (
    <>
      <JsonLd data={schema} />
      <ServiceDetailView
        service={service}
        category={category}
        relatedServices={relatedServices}
      />
    </>
  );
}
