"use client";

import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon, Call02Icon, Tick01Icon } from "@hugeicons/core-free-icons";
import { Container } from "@/components/layout/container";
import { WhatsAppButton } from "@/components/shared/whatsapp-button";
import { business } from "@/config/business";
import { getLocalAreaBySlug, type LocalArea } from "@/config/local-areas";
import { getServiceBySlug } from "@/features/services/utils/get-service";
import { useLanguage } from "@/lib/i18n";

export function AreaDetailView({ area }: { area: LocalArea }) {
  const { lang, t } = useLanguage();
  const isHi = lang === "hi";

  const areaName = isHi ? area.hiName : area.name;
  const recommended = area.recommendedServices
    .map((slug) => getServiceBySlug(slug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));
  const nearbyAreas = area.nearbySlugs
    .map((slug) => getLocalAreaBySlug(slug))
    .filter((a): a is LocalArea => Boolean(a));

  return (
    <main className="py-14 sm:py-16">
      <Container className="space-y-12">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-xs text-muted flex flex-wrap items-center gap-2">
          <Link href="/" className="hover:text-foreground">
            {t("Home", "होम")}
          </Link>
          <span>/</span>
          <Link href="/areas" className="hover:text-foreground">
            {t("Service Areas", "सेवा क्षेत्र")}
          </Link>
          <span>/</span>
          <span className="text-foreground font-semibold">
            {areaName}, {isHi ? area.hiState : area.state}
          </span>
        </nav>

        {/* Header */}
        <div className="space-y-4 max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-sage-200 bg-sage-50 px-3 py-1 text-xs font-semibold text-brand-900">
            {isHi ? `${area.hiDistrict} जिला, ${area.hiState}` : `${area.district} District, ${area.state}`} ·{" "}
            {t(`GST State Code ${area.gstStateCode}`, `GST कोड ${area.gstStateCode}`)} · PIN{" "}
            {area.pinCodes.join(", ")}
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-foreground leading-[1.12]">
            {t(
              `Accounting, GST & Tax Services in ${area.name}, ${area.state}`,
              `${area.hiName}, ${area.hiState} में अकाउंटिंग, GST और टैक्स सेवाएं`
            )}
          </h1>
          <p className="text-base sm:text-lg text-muted leading-relaxed">
            {isHi ? area.hiSummary : area.summary}
          </p>
        </div>

        {/* Main Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8 space-y-10">
            {/* Local Economy & Compliance Focus */}
            <section className="rounded-2xl border border-border bg-surface p-7 sm:p-8 space-y-5">
              <div className="space-y-2">
                <h2 className="text-xl font-bold text-foreground">
                  {t(
                    `How We Support Businesses in ${area.name}`,
                    `${area.hiName} के व्यापारियों और ठेकेदारों के लिए हमारी मदद`
                  )}
                </h2>
                <p className="text-sm text-muted leading-relaxed">
                  {isHi ? area.hiLocalEconomy : area.localEconomy}
                </p>
              </div>

              <ul className="space-y-3 pt-2">
                {(isHi ? area.hiComplianceFocus : area.complianceFocus).map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm font-medium text-foreground">
                    <HugeiconsIcon
                      icon={Tick01Icon}
                      size={18}
                      className="text-brand-700 shrink-0 mt-0.5"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Jurisdiction & Access Fact Table */}
            <section className="rounded-2xl border border-border bg-surface p-7 sm:p-8 space-y-4">
              <h2 className="text-xl font-bold text-foreground">
                {t(`Local Filing Details for ${area.name}`, `${area.hiName} के लिए मुख्य जानकारी`)}
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm border-collapse">
                  <tbody className="divide-y divide-border/80">
                    <tr>
                      <th className="py-3 pr-4 font-semibold text-muted w-44">
                        {t("District & State", "जिला व राज्य")}
                      </th>
                      <td className="py-3 font-medium text-foreground">
                        {isHi ? `${area.hiDistrict}, ${area.hiState}` : `${area.district}, ${area.state}`}
                      </td>
                    </tr>
                    <tr>
                      <th className="py-3 pr-4 font-semibold text-muted">
                        {t("GST State Code", "GST स्टेट कोड")}
                      </th>
                      <td className="py-3 font-medium text-foreground">
                        {area.gstStateCode} (
                        {area.gstStateCode === "19"
                          ? t("West Bengal jurisdiction — IGST with Jharkhand Code 20", "पश्चिम बंगाल क्षेत्र — झारखंड कोड 20 के साथ IGST")
                          : t("Jharkhand jurisdiction", "झारखंड क्षेत्र")}
                        )
                      </td>
                    </tr>
                    <tr>
                      <th className="py-3 pr-4 font-semibold text-muted">
                        {t("Postal PIN Code(s)", "पिन कोड")}
                      </th>
                      <td className="py-3 font-medium text-foreground tabular-nums">
                        {area.pinCodes.join(", ")}
                      </td>
                    </tr>
                    <tr>
                      <th className="py-3 pr-4 font-semibold text-muted">
                        {t("Distance & Access", "दूरी और मार्ग")}
                      </th>
                      <td className="py-3 text-foreground">
                        {isHi ? area.hiDistanceFromPakur : area.distanceFromPakur} —{" "}
                        <span className="text-muted">
                          {isHi ? area.hiTravelRoute : area.travelRoute}
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <th className="py-3 pr-4 font-semibold text-muted">
                        {t("Filing Mode", "फाइलिंग का तरीका")}
                      </th>
                      <td className="py-3 text-foreground">
                        {t(
                          "WhatsApp / Email document review + In-person office at Shop No. 14, Mahatma Gandhi Bus Stand, Pakur",
                          "WhatsApp / ईमेल पर कागज़ जांच और दुकान नं. 14, महात्मा गांधी बस स्टैंड, पाकुड़ में सीधी मुलाकात"
                        )}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Recommended Services */}
            <section className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-xl font-bold text-foreground">
                  {t(`Popular Services in ${area.name}`, `${area.hiName} में प्रमुख सेवाएं`)}
                </h2>
                <Link
                  href="/services"
                  className="text-xs font-semibold text-brand-900 underline underline-offset-4 hover:text-brand-700"
                >
                  {t("View all services", "सभी सेवाएं देखें")}
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {recommended.map((service) => {
                  const content = isHi ? service.hi : service;
                  return (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      className="group rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-sage-300 hover:bg-sage-50/40"
                    >
                      <h3 className="text-base font-bold text-foreground group-hover:text-brand-900">
                        {content.title}
                      </h3>
                      <p className="mt-1.5 text-xs text-muted leading-relaxed">
                        {content.shortDescription}
                      </p>
                    </Link>
                  );
                })}
              </div>
            </section>

            {/* Local FAQs */}
            <section className="rounded-2xl border border-border bg-surface p-7 sm:p-8 space-y-5">
              <h2 className="text-xl font-bold text-foreground">
                {t(`Frequently Asked Questions — ${area.name}`, `${area.hiName} से जुड़े आम सवाल`)}
              </h2>
              <div className="space-y-5">
                {area.faqs.map((faq, idx) => (
                  <div key={idx} className="space-y-1.5">
                    <h3 className="text-sm font-bold text-foreground">
                      {isHi ? faq.hiQuestion : faq.question}
                    </h3>
                    <p className="text-xs sm:text-sm text-muted leading-relaxed">
                      {isHi ? faq.hiAnswer : faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Nearby Areas Cross-links */}
            {nearbyAreas.length > 0 && (
              <section className="rounded-2xl border border-sage-200 bg-sage-50 p-6 sm:p-7 space-y-3">
                <h2 className="text-base font-bold text-foreground">
                  {t("Nearby Towns & Cities Also Served", "आसपास के अन्य सेवा क्षेत्र")}
                </h2>
                <div className="flex flex-wrap gap-2">
                  {nearbyAreas.map((nearby) => (
                    <Link
                      key={nearby.slug}
                      href={`/areas/${nearby.slug}`}
                      className="rounded-full border border-sage-300/80 bg-surface px-3.5 py-1.5 text-xs font-medium text-brand-900 transition-colors hover:border-brand-700 hover:bg-sage-100"
                    >
                      {isHi ? nearby.hiName : nearby.name} ·{" "}
                      {isHi ? nearby.hiState : nearby.state}
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Sticky Sidebar CTA */}
          <div className="lg:col-span-4 space-y-6">
            <div className="p-7 sm:p-8 rounded-2xl bg-surface border border-border space-y-6 sticky top-28">
              <div className="space-y-2">
                <h2 className="text-lg font-bold text-foreground">
                  {t(`Start from ${area.name}`, `${area.hiName} से काम शुरू करें`)}
                </h2>
                <p className="text-xs text-muted leading-relaxed">
                  {t(
                    `Speak directly with ${business.proprietor} (${business.qualification}). Share papers on WhatsApp or visit our Mahatma Gandhi Bus Stand office in Pakur.`,
                    `सीधे ${business.hiProprietor} (${business.qualification}) से बात करें। WhatsApp पर कागज़ भेजें या पाकुड़ बस स्टैंड ऑफिस आएं।`
                  )}
                </p>
              </div>

              <div className="space-y-3">
                <a
                  href={`tel:${business.phone}`}
                  className="w-full bg-surface-muted hover:bg-sage-100 text-foreground border border-border font-medium px-4 py-3 rounded-xl transition-colors flex items-center justify-center gap-2 text-xs"
                >
                  <HugeiconsIcon icon={Call02Icon} size={16} />
                  <span>{t(`Call ${business.displayPhone}`, `कॉल करें ${business.displayPhone}`)}</span>
                </a>
                <WhatsAppButton className="w-full text-xs" />
              </div>

              <div className="border-t border-border pt-4 text-xs text-muted space-y-1.5">
                <p className="font-semibold text-foreground">{business.address.primary}</p>
                <p>{t(business.hours.summary, business.hours.hiSummary)}</p>
                <Link
                  href="/contact"
                  className="pt-2 text-brand-900 hover:text-brand-700 font-semibold inline-flex items-center gap-1"
                >
                  <span>{t("Request a callback", "कॉल बैक का अनुरोध करें")}</span>
                  <HugeiconsIcon icon={ArrowRight01Icon} size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </main>
  );
}
