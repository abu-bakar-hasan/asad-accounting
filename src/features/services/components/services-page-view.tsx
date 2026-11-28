"use client";

import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { useLanguage } from "@/lib/i18n";
import type { Service, ServiceCategory } from "../types/service";
import { ServiceGrid } from "./service-grid";

export function ServicesPageView({
  services,
  categories,
}: {
  services: Service[];
  categories: ServiceCategory[];
}) {
  const { t } = useLanguage();

  return (
    <main className="py-16">
      <Container className="space-y-12">
        <SectionHeading
          title={t("All Services", "सभी सेवाएं")}
          description={t(
            "GST, income tax, daily books, company setup, and licenses—pick what you need.",
            "GST, इनकम टैक्स, बही-खाता, कंपनी सेटअप और लाइसेंस—जो काम हो, यहाँ चुनें।"
          )}
        />

        <ServiceGrid services={services} categories={categories} />
      </Container>
    </main>
  );
}
