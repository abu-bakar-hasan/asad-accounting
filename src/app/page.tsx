import {
  HeroSection,
  ServicesSection,
  AboutPreview,
  ProcessSection,
  FAQSection,
} from "@/features/home";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <ServicesSection />
      <AboutPreview />
      <ProcessSection />
      <FAQSection />
    </main>
  );
}
