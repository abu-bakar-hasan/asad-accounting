import { getLocalAreaBySlug } from "@/config/local-areas";
import { OG_SIZE, renderAreaDetailOgImage } from "@/lib/og-card";

export async function generateImageMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await Promise.resolve(params);
  const area = getLocalAreaBySlug(slug);
  return [
    {
      id: "preview",
      size: OG_SIZE,
      contentType: "image/png",
      alt: area
        ? `Accounting, GST & Tax Services in ${area.name}, ${area.state} — ASAD Accounting & Tax Solution`
        : "Regional Service Area — ASAD Accounting & Tax Solution",
    },
  ];
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return renderAreaDetailOgImage(slug);
}
