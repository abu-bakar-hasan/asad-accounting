export interface HomeFaqItem {
  question: string;
  hiQuestion: string;
  answer: string;
  hiAnswer: string;
}

export const homeFaqs: HomeFaqItem[] = [
  {
    question: "What papers do I need to file my Income Tax Return (ITR)?",
    hiQuestion: "इनकम टैक्स रिटर्न (ITR) भरने के लिए क्या कागज़ लगते हैं?",
    answer:
      "For salaried jobs: Form 16, PAN, Aadhaar, and bank statements for the year. For shops and businesses: sales and purchase bills, bank statements, and insurance or investment receipts.",
    hiAnswer:
      "नौकरी वालों के लिए: Form 16, पैन कार्ड, आधार कार्ड और पूरे साल का बैंक स्टेटमेंट। दुकान व व्यापार के लिए: बिक्री-खरीद बिल, बैंक स्टेटमेंट और LIC/बचत की रसीदें।",
  },
  {
    question: "When is GST registration compulsory?",
    hiQuestion: "GST रजिस्ट्रेशन कब लेना ज़रूरी होता है?",
    answer:
      "You need GST if your yearly sales cross ₹40 Lakhs for goods (₹20 Lakhs for services), or if you sell outside Jharkhand or on online marketplaces.",
    hiAnswer:
      "अगर सालाना बिक्री ₹40 लाख (सेवाओं में ₹20 लाख) से ज़्यादा हो, या आप झारखंड से बाहर अथवा ऑनलाइन माल बेचते हैं, तो GST ज़रूरी है।",
  },
  {
    question: "Why do banks ask for a CMA report?",
    hiQuestion: "बैंक लोन के लिए CMA रिपोर्ट क्यों मांगते हैं?",
    answer:
      "A CMA report shows your past accounts and 3-to-5-year cash projections. Banks use it to decide your Cash Credit (CC) limit or business loan.",
    hiAnswer:
      "CMA रिपोर्ट में आपके पिछले हिसाब और अगले 3 से 5 साल का अनुमान होता है। बैंक इसी के आधार पर CC लिमिट या बिज़नेस लोन पास करते हैं।",
  },
  {
    question: "Do you help with NGO setup and 12A / 80G?",
    hiQuestion: "क्या आप NGO रजिस्ट्रेशन और 12A / 80G में मदद करते हैं?",
    answer:
      "Yes. We help register Trusts and Societies, set up NITI Aayog Darpan IDs, and file 12A and 80G tax exemption applications.",
    hiAnswer:
      "हाँ। हम ट्रस्ट या सोसाइटी रजिस्ट्रेशन, नीति आयोग दर्पण (Darpan) और 12A / 80G टैक्स छूट के आवेदन में पूरी मदद करते हैं।",
  },
  {
    question: "Can I send documents on WhatsApp, or do I have to visit?",
    hiQuestion: "क्या काम WhatsApp पर हो सकता है या ऑफिस आना होगा?",
    answer:
      "Either works. Visit our Mahatma Gandhi Bus Stand or Harindanga Bazar office in Pakur, or send clear photos of your papers on WhatsApp or email—including from nearby towns like Maheshpur, Hiranpur, Barharwa, Sahibganj, Farakka, or Rampurhat.",
    hiAnswer:
      "दोनों विकल्प हैं। आप पाकुड़ में हमारे महात्मा गांधी बस स्टैंड या हरिणडांगा बाज़ार ऑफिस आ सकते हैं, या महेशपुर, हिरणपुर, बरहरवा, साहिबगंज, फरक्का या रामपुरहाट से भी WhatsApp व ईमेल से कागज़ भेजकर काम करवा सकते हैं।",
  },
];
