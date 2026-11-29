import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { JsonLd } from "@/components/shared/json-ld";
import { ContactSection } from "@/features/home/components/contact-section";
import { business } from "@/config/business";
import { createPageMetadata } from "@/lib/metadata";
import { buildContactPageGraph } from "@/lib/structured-data";

export const metadata: Metadata = createPageMetadata({
  title: "Contact & Book Consultation in Pakur",
  description: `Call ${business.displayPhone}, chat on WhatsApp, or visit ${business.name} at Mahatma Gandhi Bus Stand or Harindanga Bazar, Pakur.`,
  path: "/contact",
});

export default function ContactPage() {
  const schema = buildContactPageGraph();

  return (
    <main className="py-12">
      <JsonLd data={schema} />
      <Container className="space-y-6">
        <ContactSection headingAs="h1" />
      </Container>
    </main>
  );
}
