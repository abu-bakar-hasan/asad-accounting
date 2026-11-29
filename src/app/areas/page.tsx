import type { Metadata } from "next";
import { JsonLd } from "@/components/shared/json-ld";
import { getAllLocalAreas } from "@/config/local-areas";
import { AreasHubView } from "@/features/areas/components/areas-hub-view";
import { createPageMetadata } from "@/lib/metadata";
import { buildAreasHubGraph } from "@/lib/structured-data";

export const metadata: Metadata = createPageMetadata({
  title: "Service Areas — Pakur, Santhal Pargana & WB",
  description:
    "GST, ITR, CMA reports & e-tenders across Maheshpur, Hiranpur, Littipara, Amrapara, Pakuria, Barharwa, Sahibganj, Dumka, Godda, Farakka, Dhulian & Rampurhat.",
  path: "/areas",
});

export default function AreasPage() {
  const areas = getAllLocalAreas();
  const schema = buildAreasHubGraph(areas);

  return (
    <>
      <JsonLd data={schema} />
      <AreasHubView />
    </>
  );
}
