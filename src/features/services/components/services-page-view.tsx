"use client";

import Link from "next/link";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { localAreas } from "@/config/local-areas";
import { useLanguage } from "@/lib/i18n";
import type { Service, ServiceCategory } from "../types/service";
import { ServiceGrid } from "./service-grid";

const complianceDueDates = [
  {
    filing: "GSTR-1 (Monthly)",
    hiFiling: "GSTR-1 (मासिक)",
    dueDate: "11th of every month",
    hiDueDate: "हर महीने की 11 तारीख",
    applicability: "Regular GST taxpayers reporting outward sales",
    hiApplicability: "नियमित GST व्यापारियों की बिक्री रिपोर्ट",
  },
  {
    filing: "EPF & ESIC ECR Challan",
    hiFiling: "EPF और ESIC मासिक चालान",
    dueDate: "15th of every month",
    hiDueDate: "हर महीने की 15 तारीख",
    applicability: "Registered contractors, schools & staff establishments",
    hiApplicability: "पंजीकृत ठेकेदार, स्कूल व फर्म कर्मचारी",
  },
  {
    filing: "GSTR-3B (Monthly)",
    hiFiling: "GSTR-3B (मासिक)",
    dueDate: "20th of every month",
    hiDueDate: "हर महीने की 20 तारीख",
    applicability: "Monthly GST tax summary & ITC settlement",
    hiApplicability: "मासिक GST टैक्स सारांश और ITC भुगतान",
  },
  {
    filing: "ITR (Non-Audit)",
    hiFiling: "ITR (बिना ऑडिट)",
    dueDate: "31st July (Annual)",
    hiDueDate: "31 जुलाई (वार्षिक)",
    applicability: "Salaried employees, shopkeepers & professionals",
    hiApplicability: "नौकरीपेशा, दुकानदार व प्रोफेशनल्स",
  },
  {
    filing: "Tax Audit & Audited ITR",
    hiFiling: "टैक्स ऑडिट व ऑडिटेड ITR",
    dueDate: "31st October (Annual)",
    hiDueDate: "31 अक्टूबर (वार्षिक)",
    applicability: "Companies, audited firms & high-turnover businesses",
    hiApplicability: "कंपनियां व ऑडिट सीमा वाली फर्म",
  },
];

export function ServicesPageView({
  services,
  categories,
}: {
  services: Service[];
  categories: ServiceCategory[];
}) {
  const { lang, t } = useLanguage();
  const isHi = lang === "hi";

  return (
    <main className="py-14 sm:py-16">
      <Container className="space-y-14">
        <div className="space-y-4">
          <SectionHeading
            as="h1"
            title={t(
              "Accounting, Tax & Registration Services in Pakur",
              "पाकुड़ में अकाउंटिंग, टैक्स और रजिस्ट्रेशन सेवाएं"
            )}
            description={t(
              "GST registration & returns, Income Tax Return (ITR), Tally bookkeeping, CMA bank loan reports, Company/LLP/NGO setup, licenses, and e-tenders—reviewed directly by Md Asad Ansari (CMA Finalist).",
              "GST, इनकम टैक्स (ITR), टैली बही-खाता, बैंक लोन CMA रिपोर्ट, कंपनी/NGO सेटअप, लाइसेंस और ई-टेंडर—सीधे मो. असद अंसारी (CMA फाइनलिस्ट) की देखरेख में।"
            )}
          />
          <p className="text-xs text-muted">
            {t(
              "Available at Shop No. 14, Mahatma Gandhi Bus Stand & Harindanga Bazar, Pakur, plus via WhatsApp across nearby towns.",
              "दुकान नं. 14, महात्मा गांधी बस स्टैंड व हरिणडांगा बाज़ार, पाकुड़ और आसपास के शहरों में WhatsApp सेवा उपलब्ध।"
            )}
          </p>
        </div>

        <ServiceGrid services={services} categories={categories} />

        {/* Structured Compliance Deadlines Table (AI & Search Friendly) */}
        <section aria-labelledby="due-dates-table-heading" className="rounded-3xl border border-border bg-surface p-6 sm:p-8 space-y-5">
          <div className="space-y-1.5">
            <h2 id="due-dates-table-heading" className="text-2xl font-bold tracking-tight text-foreground">
              {t("Key Tax & Compliance Due Dates in India", "भारत में प्रमुख टैक्स और कंप्लायंस तारीखें")}
            </h2>
            <p className="text-sm text-muted">
              {t(
                "Standard statutory filing schedule tracked for clients across Pakur, Jharkhand & West Bengal.",
                "पाकुड़, झारखंड और पश्चिम बंगाल के व्यापारियों के लिए प्रमुख सरकारी फाइलिंग तारीखें।"
              )}
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-border text-xs uppercase tracking-wider text-muted">
                  <th className="py-3 pr-4 font-semibold">{t("Return / Filing", "रिटर्न / फाइलिंग")}</th>
                  <th className="py-3 pr-4 font-semibold">{t("Standard Due Date", "अंतिम तारीख")}</th>
                  <th className="py-3 font-semibold">{t("Who It Applies To", "किसके लिए लागू")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/80">
                {complianceDueDates.map((row) => (
                  <tr key={row.filing}>
                    <td className="py-3.5 pr-4 font-semibold text-foreground">
                      {isHi ? row.hiFiling : row.filing}
                    </td>
                    <td className="py-3.5 pr-4 font-medium text-brand-900">
                      {isHi ? row.hiDueDate : row.dueDate}
                    </td>
                    <td className="py-3.5 text-muted">
                      {isHi ? row.hiApplicability : row.applicability}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Cross-link to Regional Coverage */}
        <section aria-labelledby="services-areas-heading" className="rounded-3xl border border-sage-200 bg-sage-50 p-6 sm:p-8 space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 id="services-areas-heading" className="text-xl font-bold text-foreground">
                {t("Serving Pakur & Nearby Towns", "पाकुड़ और आसपास के शहर")}
              </h2>
              <p className="text-xs sm:text-sm text-muted mt-1">
                {t(
                  "Explore dedicated local filing info for Pakur blocks, Santhal Pargana, and border West Bengal.",
                  "पाकुड़ प्रखंड, संथाल परगना और पश्चिम बंगाल के सीमावर्ती शहरों की सेवा जानकारी देखें।"
                )}
              </p>
            </div>
            <Link
              href="/areas"
              className="text-xs sm:text-sm font-semibold text-brand-900 hover:text-brand-700 underline underline-offset-4 shrink-0"
            >
              {t("View all 13 service areas", "सभी 13 सेवा क्षेत्र देखें")}
            </Link>
          </div>
          <div className="flex flex-wrap gap-2">
            {localAreas.map((area) => (
              <Link
                key={area.slug}
                href={`/areas/${area.slug}`}
                className="rounded-full border border-sage-300/80 bg-surface px-3 py-1 text-xs font-medium text-brand-900 transition-colors hover:border-brand-700 hover:bg-sage-100"
              >
                {isHi ? area.hiName : area.name}
              </Link>
            ))}
          </div>
        </section>
      </Container>
    </main>
  );
}
