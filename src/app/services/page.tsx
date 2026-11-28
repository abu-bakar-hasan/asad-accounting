import type { Metadata } from "next";
import { ServicesPageView } from "@/features/services/components/services-page-view";
import { getAllServices, getAllCategories } from "@/features/services/utils/get-service";
import { business } from "@/config/business";

export const metadata: Metadata = {
  title: `Our Services — ${business.name}`,
  description: `GST, Income Tax, accounting, company setup, and license services in Pakur, Jharkhand.`,
};

export default function ServicesPage() {
  const services = getAllServices();
  const categories = getAllCategories();

  return <ServicesPageView services={services} categories={categories} />;
}
