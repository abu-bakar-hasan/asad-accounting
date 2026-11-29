import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { JsonLd } from "@/components/shared/json-ld";
import { getAllLocalAreas, getLocalAreaBySlug } from "@/config/local-areas";
import { AreaDetailView } from "@/features/areas/components/area-detail-view";
import { createPageMetadata } from "@/lib/metadata";
import { buildAreaDetailGraph } from "@/lib/structured-data";

export async function generateStaticParams() {
  return getAllLocalAreas().map((area) => ({
    slug: area.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const area = getLocalAreaBySlug(slug);

  if (!area) {
    return {
      title: "Area Not Found",
      robots: { index: false, follow: false },
    };
  }

  return createPageMetadata({
    title: area.seoTitle,
    description: area.seoDescription,
    path: `/areas/${area.slug}`,
  });
}

export default async function AreaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const area = getLocalAreaBySlug(slug);

  if (!area) {
    notFound();
  }

  const schema = buildAreaDetailGraph(area);

  return (
    <>
      <JsonLd data={schema} />
      <AreaDetailView area={area} />
    </>
  );
}
