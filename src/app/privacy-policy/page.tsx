import type { Metadata } from "next";
import { JsonLd } from "@/components/shared/json-ld";
import { LegalPageView, type LegalSectionItem } from "@/components/shared/legal-page-view";
import { business } from "@/config/business";
import { createPageMetadata } from "@/lib/metadata";
import { buildSimplePageBreadcrumbGraph } from "@/lib/structured-data";

export const metadata: Metadata = createPageMetadata({
  title: "Privacy Policy",
  description: `How ${business.name} in Pakur, Jharkhand collects, uses, and protects your PAN, Aadhaar, GST, and financial records.`,
  path: "/privacy-policy",
  includeFallbackOgImage: true,
});

const sections: LegalSectionItem[] = [
  {
    heading: "1. Papers we collect",
    hiHeading: "1. हम कौन से कागज़ लेते हैं",
    body: "To handle accounting, GST, ITR, and registrations, we collect copies of PAN, Aadhaar, bank statements, bills, electricity bills, and digital signature details.",
    hiBody: "अकाउंटिंग, GST, ITR और रजिस्ट्रेशन के लिए हम पैन, आधार, बैंक स्टेटमेंट, बिल, बिजली बिल और डिजिटल सिग्नेचर की जानकारी लेते हैं।",
  },
  {
    heading: "2. How we use them",
    hiHeading: "2. इनका उपयोग कैसे होता है",
    body: "We use your records only to prepare calculations, file returns on government portals (GST, Income Tax, MCA), and update you on your work.",
    hiBody: "आपके कागज़ों का उपयोग सिर्फ हिसाब तैयार करने, सरकारी पोर्टल (GST, इनकम टैक्स, MCA) पर फाइलिंग करने और आपको काम का अपडेट देने के लिए होता है।",
  },
  {
    heading: "3. Privacy and safety",
    hiHeading: "3. गोपनीयता और सुरक्षा",
    body: "We never sell, rent, or share your papers with outsiders. Only authorized staff handling your filing can view them.",
    hiBody: "हम आपके कागज़ किसी बाहरी व्यक्ति या संस्था को नहीं देते, न ही बेचते हैं। केवल आपका काम करने वाले अधिकृत लोग ही इन्हें देखते हैं।",
  },
  {
    heading: "4. Questions",
    hiHeading: "4. संपर्क करें",
    body: `If you have any questions about your records, write to ${business.email} or call ${business.displayPhone}.`,
    hiBody: `अपने कागज़ों से जुड़े किसी भी सवाल के लिए ${business.email} पर लिखें या ${business.displayPhone} पर कॉल करें।`,
  },
];

export default function PrivacyPolicyPage() {
  const schema = buildSimplePageBreadcrumbGraph("Privacy Policy", "/privacy-policy");

  return (
    <>
      <JsonLd data={schema} />
      <LegalPageView
        title="Privacy Policy"
        hiTitle="प्राइवेसी पॉलिसी"
        updatedLabel="Last updated: 2026"
        hiUpdatedLabel="अंतिम अपडेट: 2026"
        intro={`At ${business.name}, we treat your financial and ID papers with strict care. Here is how we handle them.`}
        hiIntro={`${business.hiName} में हम आपके वित्तीय और पहचान संबंधी कागज़ों की सुरक्षा का पूरा ध्यान रखते हैं।`}
        sections={sections}
      />
    </>
  );
}
