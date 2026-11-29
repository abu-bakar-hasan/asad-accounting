export interface NavItem {
  title: string;
  hiTitle: string;
  href: string;
}

export const navigationConfig: {
  mainNav: NavItem[];
  footerNav: {
    services: NavItem[];
    company: NavItem[];
    legal: NavItem[];
  };
} = {
  mainNav: [
    { title: "Home", hiTitle: "होम", href: "/" },
    { title: "Services", hiTitle: "सेवाएं", href: "/services" },
    { title: "Service Areas", hiTitle: "सेवा क्षेत्र", href: "/areas" },
    { title: "About", hiTitle: "हमारे बारे में", href: "/about" },
    { title: "Contact", hiTitle: "संपर्क", href: "/contact" },
  ],
  footerNav: {
    services: [
      { title: "GST Registration", hiTitle: "GST रजिस्ट्रेशन", href: "/services/gst-registration" },
      { title: "GST Return Filing", hiTitle: "GST रिटर्न फाइलिंग", href: "/services/gst-return-filing" },
      { title: "Income Tax Return (ITR)", hiTitle: "इनकम टैक्स रिटर्न (ITR)", href: "/services/itr-filing" },
      { title: "Accounting & Bookkeeping", hiTitle: "अकाउंटिंग और बही-खाता", href: "/services/accounting-bookkeeping" },
      { title: "Company Registration", hiTitle: "कंपनी रजिस्ट्रेशन", href: "/services/company-incorporation" },
      { title: "NGO, Trust & 12A/80G", hiTitle: "NGO, ट्रस्ट व 12A/80G", href: "/services/ngo-trust-registration" },
      { title: "Government E-Tender", hiTitle: "सरकारी ई-टेंडर", href: "/services/tender-filing" },
    ],
    company: [
      { title: "About Md Asad Ansari", hiTitle: "मो. असद अंसारी", href: "/about" },
      { title: "All Services", hiTitle: "सभी सेवाएं", href: "/services" },
      { title: "Service Areas & Nearby Towns", hiTitle: "आसपास के शहर व ब्लॉक", href: "/areas" },
      { title: "Pakur Offices", hiTitle: "पाकुड़ ऑफिस", href: "/contact#locations" },
      { title: "Talk to Us", hiTitle: "सलाह लें", href: "/contact" },
    ],
    legal: [
      { title: "Privacy Policy", hiTitle: "प्राइवेसी पॉलिसी", href: "/privacy-policy" },
      { title: "Terms & Conditions", hiTitle: "नियम व शर्तें", href: "/terms" },
    ],
  },
};
