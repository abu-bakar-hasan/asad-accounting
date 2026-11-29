"use client";

import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { useLanguage } from "@/lib/i18n";

export interface LegalSectionItem {
  heading: string;
  hiHeading: string;
  body: string;
  hiBody: string;
}

interface LegalPageViewProps {
  title: string;
  hiTitle: string;
  updatedLabel: string;
  hiUpdatedLabel: string;
  intro: string;
  hiIntro: string;
  sections: LegalSectionItem[];
}

export function LegalPageView({
  title,
  hiTitle,
  updatedLabel,
  hiUpdatedLabel,
  intro,
  hiIntro,
  sections,
}: LegalPageViewProps) {
  const { lang, t } = useLanguage();
  const isHi = lang === "hi";

  return (
    <main className="py-16">
      <Container className="space-y-8 max-w-3xl">
        <SectionHeading
          as="h1"
          title={t(title, hiTitle)}
          description={t(updatedLabel, hiUpdatedLabel)}
        />

        <div className="text-muted text-sm leading-relaxed space-y-6">
          <p>{t(intro, hiIntro)}</p>

          {sections.map((section) => (
            <div key={section.heading} className="space-y-2">
              <h2 className="text-base font-bold text-foreground">
                {isHi ? section.hiHeading : section.heading}
              </h2>
              <p>{isHi ? section.hiBody : section.body}</p>
            </div>
          ))}
        </div>
      </Container>
    </main>
  );
}
