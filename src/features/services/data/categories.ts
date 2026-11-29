import type { ServiceCategory } from "../types/service";

export const categories: ServiceCategory[] = [
  {
    id: "taxation",
    name: "Taxation & GST",
    description: "GST setup, monthly returns, and income tax filing.",
    hi: {
      name: "टैक्स और GST",
      description: "GST रजिस्ट्रेशन, मासिक रिटर्न और इनकम टैक्स फाइलिंग।",
    },
  },
  {
    id: "accounting",
    name: "Accounting & Audit",
    description: "Daily books, balance sheets, and bank loan CMA reports.",
    hi: {
      name: "अकाउंटिंग और ऑडिट",
      description: "रोज़ का हिसाब, बैलेंस शीट और बैंक लोन की CMA रिपोर्ट।",
    },
  },
  {
    id: "registration",
    name: "Business Setup",
    description: "Private Limited, OPC, and LLP company registration.",
    hi: {
      name: "बिज़नेस रजिस्ट्रेशन",
      description: "प्राइवेट लिमिटेड, OPC और LLP कंपनी का रजिस्ट्रेशन।",
    },
  },
  {
    id: "licenses",
    name: "Licenses",
    description: "MSME Udyam, FSSAI food license, and brand trademarks.",
    hi: {
      name: "लाइसेंस और सर्टिफिकेट",
      description: "MSME उद्यम, FSSAI फ़ूड लाइसेंस और ट्रेडमार्क रजिस्ट्रेशन।",
    },
  },
  {
    id: "legal",
    name: "Legal & Compliance",
    description: "PF and ESI, deed writing, and other business compliance support.",
    hi: {
      name: "कानूनी अनुपालन",
      description: "PF और ESI, डीड लेखन और अन्य व्यावसायिक अनुपालन में सहायता।",
    },
  },
  {
    id: "tender",
    name: "Tenders",
    description: "Government e-tender bids and Digital Signature (DSC) setup.",
    hi: {
      name: "टेंडर और DSC",
      description: "सरकारी ई-टेंडर फाइलिंग और डिजिटल सिग्नेचर (DSC) मदद।",
    },
  },
];
