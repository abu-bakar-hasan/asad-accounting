import type { Metadata } from "next";
import { JsonLd } from "@/components/shared/json-ld";
import {
  HeroSection,
  ServicesSection,
  AboutPreview,
  ProcessSection,
  AreasPreview,
  FAQSection,
} from "@/features/home";
import { homeFaqs } from "@/features/home/data/faqs";
import { createPageMetadata } from "@/lib/metadata";
import { buildHomePageGraph } from "@/lib/structured-data";

export const metadata: Metadata = createPageMetadata({
  title: "ASAD Accounting & Tax Solution — GST & ITR in Pakur",
  description:
    "GST registration, ITR filing, Tally accounting, CMA loan reports, Company/NGO setup & e-tenders in Pakur, Jharkhand by Md Asad Ansari (CMA Finalist).",
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  const schema = buildHomePageGraph(
    homeFaqs.map((faq) => ({ question: faq.question, answer: faq.answer }))
  );

  return (
    <main>
      <JsonLd data={schema} />
      <HeroSection />
      <ServicesSection />
      <AboutPreview />
      <ProcessSection />
      <AreasPreview />
      <FAQSection />
    </main>
  );
}
