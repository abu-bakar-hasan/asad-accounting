import type { Metadata } from "next";
import { JsonLd } from "@/components/shared/json-ld";
import { ServicesPageView } from "@/features/services/components/services-page-view";
import { getAllServices, getAllCategories } from "@/features/services/utils/get-service";
import { createPageMetadata } from "@/lib/metadata";
import { buildServicesDirectoryGraph } from "@/lib/structured-data";

export const metadata: Metadata = createPageMetadata({
  title: "GST, ITR, Accounting & Registration Services",
  description:
    "Explore 21 tax, GST, ITR, Tally accounting, CMA loan report, Company/LLP/NGO setup, Udyam, FSSAI, DSC & e-tender services in Pakur, Jharkhand.",
  path: "/services",
});

export default function ServicesPage() {
  const services = getAllServices();
  const categories = getAllCategories();
  const schema = buildServicesDirectoryGraph(services);

  return (
    <>
      <JsonLd data={schema} />
      <ServicesPageView services={services} categories={categories} />
    </>
  );
}
