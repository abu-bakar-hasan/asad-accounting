"use client";

import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowUpRight01Icon, Location01Icon } from "@hugeicons/core-free-icons";
import { Container } from "@/components/layout/container";
import { localAreas, regionGroups } from "@/config/local-areas";
import { useLanguage } from "@/lib/i18n";

export function AreasPreview() {
  const { lang, t } = useLanguage();
  const isHi = lang === "hi";

  return (
    <section
      aria-labelledby="areas-preview-heading"
      className="bg-background py-16 sm:py-24"
    >
      <Container className="space-y-10 sm:space-y-12">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div aria-hidden="true" className="mb-4 h-1 w-12 rounded-full bg-brand-800" />
            <h2
              id="areas-preview-heading"
              className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl leading-[1.14]"
            >
              {t(
                "Serving Pakur and neighbouring towns.",
                "पाकुड़ और आसपास के सभी प्रमुख शहर।"
              )}
            </h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              {t(
                "Walk into our Mahatma Gandhi Bus Stand office in Pakur or file from anywhere in Santhal Pargana and border West Bengal via WhatsApp.",
                "पाकुड़ में महात्मा गांधी बस स्टैंड ऑफिस आएं या संथाल परगना व बंगाल सीमा क्षेत्र से WhatsApp पर काम करवाएं।"
              )}
            </p>
          </div>

          <Link
            href="/areas"
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-brand-900 hover:text-brand-800 transition-colors shrink-0 sm:text-base"
          >
            <span>{t("Explore all service areas", "सभी सेवा क्षेत्र देखें")}</span>
            <HugeiconsIcon
              icon={ArrowUpRight01Icon}
              size={18}
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {regionGroups.map((group) => {
            const areas = localAreas.filter((a) => a.regionGroup === group.id);
            return (
              <div
                key={group.id}
                className="flex flex-col justify-between rounded-[24px] border border-border bg-surface p-6 sm:p-7"
              >
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-800">
                    <HugeiconsIcon icon={Location01Icon} size={14} />
                    <span>
                      {group.id === "bengal-border"
                        ? t("West Bengal (GST Code 19)", "पश्चिम बंगाल (कोड 19)")
                        : t("Jharkhand (GST Code 20)", "झारखंड (कोड 20)")}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold tracking-tight text-foreground">
                    {isHi ? group.hiTitle : group.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-muted">
                    {isHi ? group.hiDescription : group.description}
                  </p>
                </div>

                <ul className="mt-6 flex flex-wrap gap-2 border-t border-border/80 pt-5">
                  {areas.map((area) => (
                    <li key={area.slug}>
                      <Link
                        href={`/areas/${area.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-sage-200 bg-sage-50 px-3 py-1.5 text-xs font-medium text-brand-900 transition-colors hover:border-brand-700 hover:bg-sage-100"
                      >
                        <span>{isHi ? area.hiName : area.name}</span>
                        <span className="text-[10px] text-muted">
                          {area.pinCodes[0]}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
