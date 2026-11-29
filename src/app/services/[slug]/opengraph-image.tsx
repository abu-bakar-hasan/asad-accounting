import { OG_SIZE, renderServiceDetailOgImage } from "@/lib/og-card";
import { getServiceBySlug } from "@/features/services/utils/get-service";

export async function generateImageMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await Promise.resolve(params);
  const service = getServiceBySlug(slug);
  return [
    {
      id: "preview",
      size: OG_SIZE,
      contentType: "image/png",
      alt: service
        ? `${service.title} in Pakur, Jharkhand — ASAD Accounting & Tax Solution`
        : "Accounting & Tax Service — ASAD Accounting & Tax Solution",
    },
  ];
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return renderServiceDetailOgImage(slug);
}
