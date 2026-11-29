"use client";

import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon, Call02Icon, Location01Icon } from "@hugeicons/core-free-icons";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { WhatsAppButton } from "@/components/shared/whatsapp-button";
import { business } from "@/config/business";
import { localAreas, regionGroups } from "@/config/local-areas";
import { useLanguage } from "@/lib/i18n";

export function AreasHubView() {
  const { lang, t } = useLanguage();
  const isHi = lang === "hi";

  return (
    <main className="py-14 sm:py-16">
      <Container className="space-y-14">
        <div className="space-y-6">
          <nav aria-label="Breadcrumb" className="text-xs text-muted flex items-center gap-2">
            <Link href="/" className="hover:text-foreground">
              {t("Home", "होम")}
            </Link>
            <span>/</span>
            <span className="text-foreground font-semibold">
              {t("Service Areas", "सेवा क्षेत्र")}
            </span>
          </nav>

          <SectionHeading
            as="h1"
            title={t(
              "Accounting, GST & Tax Services Across Pakur & Neighbouring Towns",
              "पाकुड़ और आसपास के सभी प्रमुख शहरों में अकाउंटिंग व टैक्स सेवाएं"
            )}
            description={t(
              "From our primary office at Shop No. 14, Mahatma Gandhi Bus Stand, Pakur (and Harindanga Bazar), Md Asad Ansari (CMA Finalist) serves shops, contractors, stone & transport firms, and NGOs across all 6 Pakur blocks, Santhal Pargana cities, and border West Bengal.",
              "महात्मा गांधी बस स्टैंड और हरिणडांगा बाज़ार, पाकुड़ से मो. असद अंसारी (CMA फाइनलिस्ट) पाकुड़ के सभी 6 प्रखंडों, संथाल परगना और पश्चिम बंगाल के सीमावर्ती शहरों के व्यापारियों व ठेकेदारों को सेवाएं देते हैं।"
            )}
          />

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <WhatsAppButton className="text-xs" />
            <a
              href={`tel:${business.phone}`}
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-5 py-3.5 text-xs font-semibold text-foreground transition-colors hover:border-brand-700 hover:bg-sage-50"
            >
              <HugeiconsIcon icon={Call02Icon} size={16} />
              <span>{t(`Call ${business.displayPhone}`, `कॉल करें ${business.displayPhone}`)}</span>
            </a>
          </div>
        </div>

        {/* Regional Cards by Jurisdiction */}
        <div className="space-y-12">
          {regionGroups.map((group) => {
            const areas = localAreas.filter((a) => a.regionGroup === group.id);
            return (
              <section key={group.id} aria-labelledby={`group-${group.id}`} className="space-y-5">
                <div className="max-w-2xl space-y-1.5">
                  <h2 id={`group-${group.id}`} className="text-2xl font-bold tracking-tight text-foreground">
                    {isHi ? group.hiTitle : group.title}
                  </h2>
                  <p className="text-sm text-muted">
                    {isHi ? group.hiDescription : group.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {areas.map((area) => (
                    <article
                      key={area.slug}
                      className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-sage-300"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-wider text-brand-800">
                          <span className="inline-flex items-center gap-1">
                            <HugeiconsIcon icon={Location01Icon} size={13} />
                            {isHi ? area.hiDistrict : area.district} ·{" "}
                            {isHi ? area.hiState : area.state}
                          </span>
                          <span className="rounded-full bg-sage-100 px-2.5 py-0.5 text-[10px] font-semibold text-brand-900">
                            {t(`GST ${area.gstStateCode}`, `GST ${area.gstStateCode}`)}
                          </span>
                        </div>

                        <h3 className="text-xl font-bold text-foreground">
                          <Link href={`/areas/${area.slug}`} className="hover:text-brand-800 transition-colors">
                            {isHi ? area.hiName : area.name}
                          </Link>
                        </h3>

                        <p className="text-xs font-medium text-brand-900">
                          {isHi ? area.hiDistanceFromPakur : area.distanceFromPakur} · PIN{" "}
                          {area.pinCodes.join(", ")}
                        </p>

                        <p className="text-xs leading-relaxed text-muted line-clamp-3">
                          {isHi ? area.hiLocalEconomy : area.localEconomy}
                        </p>
                      </div>

                      <div className="mt-5 border-t border-border/80 pt-4">
                        <Link
                          href={`/areas/${area.slug}`}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-900 hover:text-brand-700"
                        >
                          <span>
                            {t(
                              `Services in ${area.name}`,
                              `${area.hiName} में सेवाएं देखें`
                            )}
                          </span>
                          <HugeiconsIcon icon={ArrowRight01Icon} size={14} />
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        {/* Regional Comparison Table (Structured for Google & AI Search) */}
        <section aria-labelledby="coverage-table-heading" className="rounded-3xl border border-border bg-surface p-6 sm:p-8 space-y-5">
          <div className="space-y-1.5">
            <h2 id="coverage-table-heading" className="text-2xl font-bold tracking-tight text-foreground">
              {t("Quick Distance & Jurisdiction Guide", "दूरी, पिन कोड और GST स्टेट कोड तालिका")}
            </h2>
            <p className="text-sm text-muted">
              {t(
                "Compare district, GST State Code (20 for Jharkhand, 19 for West Bengal), PIN codes, and Pakur office access.",
                "सभी क्षेत्रों का जिला, GST स्टेट कोड (झारखंड 20 / बंगाल 19), पिन कोड और दूरी की जानकारी।"
              )}
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-border text-xs uppercase tracking-wider text-muted">
                  <th className="py-3 pr-4 font-semibold">{t("Town / City", "शहर / प्रखंड")}</th>
                  <th className="py-3 pr-4 font-semibold">{t("District & State", "जिला व राज्य")}</th>
                  <th className="py-3 pr-4 font-semibold">{t("GST Code", "GST कोड")}</th>
                  <th className="py-3 pr-4 font-semibold">{t("PIN Code(s)", "पिन कोड")}</th>
                  <th className="py-3 font-semibold">{t("From Pakur Office", "पाकुड़ से दूरी")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/80">
                {localAreas.map((area) => (
                  <tr key={area.slug}>
                    <td className="py-3.5 pr-4 font-semibold">
                      <Link
                        href={`/areas/${area.slug}`}
                        className="text-brand-900 hover:underline underline-offset-4"
                      >
                        {isHi ? area.hiName : area.name}
                      </Link>
                    </td>
                    <td className="py-3.5 pr-4 text-muted">
                      {isHi ? `${area.hiDistrict}, ${area.hiState}` : `${area.district}, ${area.state}`}
                    </td>
                    <td className="py-3.5 pr-4 font-medium text-foreground">{area.gstStateCode}</td>
                    <td className="py-3.5 pr-4 text-muted tabular-nums">{area.pinCodes.join(", ")}</td>
                    <td className="py-3.5 text-muted">
                      {isHi ? area.hiDistanceFromPakur : area.distanceFromPakur}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </Container>
    </main>
  );
}
