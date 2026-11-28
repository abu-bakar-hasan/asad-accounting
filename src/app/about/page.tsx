import type { Metadata } from "next";
import {
  AboutHero,
  PracticePillars,
  GoogleReviewsSection,
  LocationsSection,
} from "@/features/about";
import { business } from "@/config/business";

export const metadata: Metadata = {
  title: `About Us — ${business.name}`,
  description: `Meet ${business.proprietor} (${business.qualification}), proprietor of ${business.name} in Pakur, Jharkhand. View our 5.0 Google rating and client reviews.`,
};

export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <PracticePillars />
      <GoogleReviewsSection />
      <LocationsSection />
    </main>
  );
}
