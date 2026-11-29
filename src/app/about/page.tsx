import type { Metadata } from "next";
import { JsonLd } from "@/components/shared/json-ld";
import {
  AboutHero,
  PracticePillars,
  GoogleReviewsSection,
  LocationsSection,
} from "@/features/about";
import { business } from "@/config/business";
import { googleBusinessProfile } from "@/features/about/data/google-reviews";
import { createPageMetadata } from "@/lib/metadata";
import { buildAboutPageGraph } from "@/lib/structured-data";

export const metadata: Metadata = createPageMetadata({
  title: `About ${business.proprietor} (${business.qualification})`,
  description: `Meet ${business.proprietor} (${business.qualification}), proprietor of ${business.name} in Pakur, Jharkhand. ${googleBusinessProfile.rating.toFixed(1)} Google rating across ${googleBusinessProfile.totalReviews} reviews.`,
  path: "/about",
});

export default function AboutPage() {
  const schema = buildAboutPageGraph();

  return (
    <main>
      <JsonLd data={schema} />
      <AboutHero />
      <PracticePillars />
      <GoogleReviewsSection />
      <LocationsSection />
    </main>
  );
}
