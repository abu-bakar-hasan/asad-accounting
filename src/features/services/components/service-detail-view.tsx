"use client";

import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Tick01Icon,
  ArrowRight01Icon,
  Call02Icon,
} from "@hugeicons/core-free-icons";
import { Container } from "@/components/layout/container";
import { WhatsAppButton } from "@/components/shared/whatsapp-button";
import { useLanguage } from "@/lib/i18n";
import { business } from "@/config/business";
import { localAreas } from "@/config/local-areas";
import type { Service, ServiceCategory } from "../types/service";

export function ServiceDetailView({
  service,
  category,
  relatedServices = [],
}: {
  service: Service;
  category?: ServiceCategory;
  relatedServices?: Service[];
}) {
  const { lang, t } = useLanguage();
  const isHi = lang === "hi";
  const content = isHi ? service.hi : service;
  const catName = category
    ? isHi
      ? category.hi.name
      : category.name
    : t("Our Services", "हमारी सेवाएं");

  return (
    <main className="py-16">
      <Container className="space-y-12">
        {/* Breadcrumb navigation */}
        <nav aria-label="Breadcrumb" className="text-xs text-muted flex items-center gap-2">
          <Link href="/" className="hover:text-foreground">
            {t("Home", "होम")}
          </Link>
          <span>/</span>
          <Link href="/services" className="hover:text-foreground">
            {t("Services", "सेवाएं")}
          </Link>
          <span>/</span>
          <span className="text-foreground font-semibold">{content.title}</span>
        </nav>

        {/* Header */}
        <div className="space-y-4 max-w-3xl">
          <span className="text-xs font-semibold text-brand-900 block">
            {catName}
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-foreground">
            {content.title}
          </h1>
          <p className="text-lg text-muted leading-relaxed">
            {content.description}
          </p>
        </div>

        {/* Content columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-8 space-y-10">
            {/* Benefits */}
            {content.benefits && content.benefits.length > 0 && (
              <div className="p-8 rounded-2xl bg-surface border border-border space-y-4">
                <h2 className="text-xl font-bold text-foreground">
                  {t("What you get", "आपको क्या मिलता है")}
                </h2>
                <ul className="space-y-3">
                  {content.benefits.map((benefit, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm text-foreground font-medium"
                    >
                      <HugeiconsIcon
                        icon={Tick01Icon}
                        size={18}
                        className="text-brand-700 shrink-0 mt-0.5"
                      />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Required Documents */}
            {content.documents && content.documents.length > 0 && (
              <div className="p-8 rounded-2xl bg-surface border border-border space-y-4">
                <h2 className="text-xl font-bold text-foreground">
                  {t("Papers you need", "ज़रूरी कागज़ात")}
                </h2>
                <ul className="space-y-2.5">
                  {content.documents.map((doc, idx) => (
                    <li
                      key={idx}
                      className="text-sm text-muted flex items-start gap-2.5"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-700 mt-2 shrink-0"></span>
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Service FAQs */}
            {content.faqs && content.faqs.length > 0 && (
              <div className="p-8 rounded-2xl bg-surface border border-border space-y-4">
                <h2 className="text-xl font-bold text-foreground">
                  {t("Common questions", "आम सवाल")}
                </h2>
                <div className="space-y-4">
                  {content.faqs.map((faq, idx) => (
                    <div key={idx} className="space-y-1">
                      <h3 className="text-sm font-bold text-foreground">
                        {faq.question}
                      </h3>
                      <p className="text-xs text-muted leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Nearby Areas Served */}
            <div className="p-8 rounded-2xl bg-sage-50 border border-sage-200 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg font-bold text-foreground">
                  {t(
                    `${content.title} in Pakur & Nearby Towns`,
                    `पाकुड़ और आसपास के शहरों में ${content.title}`
                  )}
                </h2>
                <Link
                  href="/areas"
                  className="text-xs font-semibold text-brand-900 underline underline-offset-4 hover:text-brand-700"
                >
                  {t("All service areas", "सभी क्षेत्र देखें")}
                </Link>
              </div>
              <p className="text-xs text-muted leading-relaxed">
                {t(
                  `Available via walk-in visit at Shop No. 14, Mahatma Gandhi Bus Stand, Pakur or WhatsApp document check across Pakur district, Santhal Pargana, and West Bengal border towns:`,
                  `पाकुड़ बस स्टैंड ऑफिस में सीधी मुलाकात या आसपास के क्षेत्रों से WhatsApp द्वारा फाइलिंग:`
                )}
              </p>
              <div className="flex flex-wrap gap-2">
                {localAreas.slice(0, 8).map((area) => (
                  <Link
                    key={area.slug}
                    href={`/areas/${area.slug}`}
                    className="rounded-full border border-sage-300/80 bg-surface px-3 py-1 text-xs font-medium text-brand-900 transition-colors hover:border-brand-700 hover:bg-sage-100"
                  >
                    {isHi ? area.hiName : area.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Related Services */}
            {relatedServices.length > 0 && (
              <div className="space-y-4">
                <h2 className="text-xl font-bold text-foreground">
                  {t("Related services", "अन्य संबंधित सेवाएं")}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {relatedServices.map((rel) => {
                    const relContent = isHi ? rel.hi : rel;
                    return (
                      <Link
                        key={rel.slug}
                        href={`/services/${rel.slug}`}
                        className="group rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-sage-300 hover:bg-sage-50/40"
                      >
                        <h3 className="text-sm font-bold text-foreground group-hover:text-brand-900">
                          {relContent.title}
                        </h3>
                        <p className="mt-1 text-xs text-muted leading-relaxed line-clamp-2">
                          {relContent.shortDescription}
                        </p>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar CTA */}
          <div className="lg:col-span-4 space-y-6">
            <div className="p-8 rounded-2xl bg-surface border border-border space-y-6 sticky top-28">
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-foreground">
                  {t(`Start ${content.title}`, `${content.title} शुरू करें`)}
                </h3>
                <p className="text-xs text-muted leading-relaxed">
                  {t(
                    `Talk directly with ${business.proprietor} (${business.qualification}) to check papers and start.`,
                    `कागज़ जांचने और काम शुरू करने के लिए सीधे ${business.hiProprietor} (${business.qualification}) से बात करें।`
                  )}
                </p>
              </div>

              <div className="space-y-3 pt-2">
                <a
                  href={`tel:${business.phone}`}
                  className="w-full bg-surface-muted hover:bg-sage-100 text-foreground border border-border font-medium px-4 py-3 rounded-xl transition-colors flex items-center justify-center gap-2 text-xs"
                >
                  <HugeiconsIcon icon={Call02Icon} size={16} />
                  <span>{t(`Call ${business.displayPhone}`, `कॉल करें ${business.displayPhone}`)}</span>
                </a>

                <WhatsAppButton className="w-full text-xs" />
              </div>

              <div className="pt-4 border-t border-border text-center">
                <Link
                  href="/contact"
                  className="text-xs text-brand-900 hover:text-brand-800 font-semibold inline-flex items-center gap-1"
                >
                  <span>{t("Book an office visit", "ऑफिस विज़िट बुक करें")}</span>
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
