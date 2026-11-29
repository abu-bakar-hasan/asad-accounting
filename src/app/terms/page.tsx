import type { Metadata } from "next";
import { JsonLd } from "@/components/shared/json-ld";
import { LegalPageView, type LegalSectionItem } from "@/components/shared/legal-page-view";
import { business } from "@/config/business";
import { createPageMetadata } from "@/lib/metadata";
import { buildSimplePageBreadcrumbGraph } from "@/lib/structured-data";

export const metadata: Metadata = createPageMetadata({
  title: "Terms & Conditions",
  description: `Simple terms of engagement for GST, ITR, accounting, and registration services with ${business.name} in Pakur.`,
  path: "/terms",
  includeFallbackOgImage: true,
});

const sections: LegalSectionItem[] = [
  {
    heading: "1. Your papers",
    hiHeading: "1. सही कागज़ और जानकारी",
    body: "Please share true, complete, and up-to-date bills and ID papers. All filings are based on the records you provide.",
    hiBody: "कृपया सही, पूरे और ताज़ा बिल व पहचान पत्र दें। सभी फाइलिंग आपके दिए गए रिकॉर्ड के आधार पर ही की जाती हैं।",
  },
  {
    heading: "2. Due dates",
    hiHeading: "2. समय पर कागज़ भेजना",
    body: "We remind clients before due dates, and we ask that you send papers at least 3 to 5 working days early to avoid portal rush or late fees.",
    hiBody: "हम तारीख से पहले याद दिलाते हैं, लेकिन लेट फीस या पोर्टल धीमा होने से बचने के लिए कृपया 3 से 5 दिन पहले कागज़ भेज दें।",
  },
  {
    heading: "3. Scope of work",
    hiHeading: "3. काम का दायरा",
    body: "We prepare and file applications on your behalf. Final approval, certificates, or refunds depend on the government departments (CBIC, CBDT, MCA, etc.).",
    hiBody: "हम आपकी ओर से आवेदन तैयार और जमा करते हैं। अंतिम मंज़ूरी, सर्टिफिकेट या रिफंड संबंधित सरकारी विभाग के नियमों पर निर्भर करता है।",
  },
  {
    heading: "4. Questions",
    hiHeading: "4. संपर्क",
    body: `For any questions before starting work, email ${business.email} or call ${business.displayPhone}.`,
    hiBody: `काम शुरू करने से पहले किसी भी जानकारी के लिए ${business.email} पर लिखें या ${business.displayPhone} पर कॉल करें।`,
  },
];

export default function TermsPage() {
  const schema = buildSimplePageBreadcrumbGraph("Terms & Conditions", "/terms");

  return (
    <>
      <JsonLd data={schema} />
      <LegalPageView
        title="Terms & Conditions"
        hiTitle="नियम व शर्तें"
        updatedLabel="Last updated: 2026"
        hiUpdatedLabel="अंतिम अपडेट: 2026"
        intro={`When you work with ${business.name} for tax, accounting, or registration help, these simple terms apply.`}
        hiIntro={`टैक्स, अकाउंटिंग या रजिस्ट्रेशन के काम के लिए ${business.hiName} से जुड़ने पर ये सामान्य नियम लागू होते हैं।`}
        sections={sections}
      />
    </>
  );
}
