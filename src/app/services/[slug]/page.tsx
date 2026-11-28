import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ServiceDetailView } from "@/features/services/components/service-detail-view";
import {
  getAllServices,
  getServiceBySlug,
  getCategoryById,
} from "@/features/services/utils/get-service";
import { business } from "@/config/business";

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
    };
  }

  return {
    title: `${service.title} — ${business.name}`,
    description: service.shortDescription,
  };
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

  return <ServiceDetailView service={service} category={category} />;
}
