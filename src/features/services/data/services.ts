import type { Service } from "../types/service";
import { additionalServices } from "./additional-services";

export const services: Service[] = [
  {
    slug: "gst-registration",
    title: "GST Registration",
    seoTitle: "GST Registration in Pakur, Jharkhand",
    seoDescription:
      "Fast GST number registration in Pakur and Santhal Pargana. Document check, HSN/SAC selection, and ARN tracking by Md Asad Ansari (CMA Finalist).",
    shortDescription: "Get your GST number fast without portal errors or delays.",
    category: "taxation",
    featured: true,
    cardLabel: "GST Portal Filing",
    cardSublabel: "Papers & ARN Check",
    description:
      "We check your papers, pick the right HSN/SAC codes, and file your GST REG-01 application on the GST portal for shops, contractors, and transporters across Pakur and nearby towns.",
    benefits: [
      "Papers checked upfront so your form isn't rejected",
      "Right HSN / SAC codes to avoid future tax notices",
      "ARN tracking until your GST certificate arrives",
    ],
    documents: [
      "PAN & Aadhaar of owner or partners",
      "Shop electricity bill or municipal tax receipt",
      "Rent agreement and owner NOC (if rented)",
      "Bank passbook or cancelled cheque",
    ],
    faqs: [
      {
        question: "Who needs a GST registration?",
        answer:
          "Businesses selling goods over ₹40 Lakhs a year (₹20 Lakhs for services), or selling outside Jharkhand or on online marketplaces.",
      },
      {
        question: "How long does it take to get a GST number?",
        answer:
          "Usually 3 to 7 working days once verified papers and Aadhaar authentication are completed without portal queries.",
      },
      {
        question: "Can traders from Maheshpur, Barharwa, or Farakka apply through your Pakur office?",
        answer:
          "Yes. You can share clear documents on WhatsApp or visit our Mahatma Gandhi Bus Stand office in Pakur, and we handle the full GST portal filing and ARN tracking.",
      },
    ],
    hi: {
      title: "GST रजिस्ट्रेशन",
      shortDescription: "बिना किसी गलती के तेज़ी से नया GST नंबर पाएं।",
      cardLabel: "GST पोर्टल फाइलिंग",
      cardSublabel: "कागज़ और ARN ट्रैकिंग",
      description:
        "हम आपके कागज़ जांचते हैं, सही HSN/SAC कोड चुनते हैं और पाकुड़ व आसपास के व्यापारियों के लिए GST पोर्टल पर आवेदन जमा करते हैं।",
      benefits: [
        "कागज़ पहले चेक होते हैं ताकि फॉर्म रिजेक्ट न हो",
        "भविष्य के नोटिस से बचने के लिए सही HSN / SAC कोड",
        "GST सर्टिफिकेट आने तक ARN की पूरी ट्रैकिंग",
      ],
      documents: [
        "प्रोप्राइटर या पार्टनर का पैन और आधार कार्ड",
        "दुकान का बिजली बिल या नगर निगम रसीद",
        "किरायानामा और मकान मालिक की NOC",
        "बैंक खाता विवरण या कैंसल चेक",
      ],
      faqs: [
        {
          question: "GST रजिस्ट्रेशन किसके लिए ज़रूरी है?",
          answer:
            "सालाना ₹40 लाख से ज़्यादा माल बेचने वाले (सेवाओं में ₹20 लाख) या राज्य से बाहर व ऑनलाइन बिक्री करने वाले व्यापारियों के लिए।",
        },
        {
          question: "GST नंबर मिलने में कितना समय लगता है?",
          answer:
            "सही कागज़ और आधार सत्यापन पूरा होने के बाद आमतौर पर 3 से 7 कार्य दिवस लगते हैं।",
        },
        {
          question: "क्या महेशपुर, बरहरवा या फरक्का से भी GST रजिस्ट्रेशन हो सकता है?",
          answer:
            "हाँ। आप WhatsApp पर कागज़ भेजकर या पाकुड़ बस स्टैंड ऑफिस आकर पूरा GST रजिस्ट्रेशन करवा सकते हैं।",
        },
      ],
    },
  },
  {
    slug: "gst-return-filing",
    title: "GST Return Filing",
    seoTitle: "GST Return Filing (GSTR-1 & 3B) in Pakur",
    seoDescription:
      "On-time GSTR-1, GSTR-3B, QRMP, and GSTR-9 filing in Pakur with GSTR-2B input tax credit reconciliation. Prevent late fees and notices.",
    shortDescription: "On-time monthly and quarterly GST returns with full credit match.",
    category: "taxation",
    featured: true,
    cardLabel: "GSTR-1 & GSTR-3B",
    cardSublabel: "Monthly & Quarterly",
    description:
      "We match your purchase bills with GSTR-2B so you claim every eligible rupee of input tax credit (ITC) and avoid late fees, interest, and GST DRC-01 notices.",
    benefits: [
      "Purchase bills matched with GSTR-2B before filing",
      "Filed before the 11th (GSTR-1) and 20th (GSTR-3B)",
      "Reminders and annual return (GSTR-9) included",
    ],
    documents: [
      "Sales bills and e-way bills for the month or quarter",
      "Purchase and expense bills",
      "Bank statement for matching",
    ],
    faqs: [
      {
        question: "What are the monthly GST return due dates?",
        answer:
          "For monthly filers, GSTR-1 (sales details) is due by the 11th and GSTR-3B (tax summary and payment) is due by the 20th of the following month.",
      },
      {
        question: "Do you handle Nil GST returns and QRMP quarterly filings?",
        answer:
          "Yes. We file Nil returns, regular monthly returns, and quarterly QRMP IFF/GSTR-3B filings, and remind you 3–5 days before deadlines.",
      },
    ],
    hi: {
      title: "GST रिटर्न फाइलिंग",
      shortDescription: "समय पर मासिक और तिमाही GST रिटर्न और पूरा ITC मिलान।",
      cardLabel: "GSTR-1 और GSTR-3B",
      cardSublabel: "मासिक व तिमाही",
      description:
        "हम आपके खरीद बिलों को GSTR-2B से मिलाते हैं ताकि आपको पूरा टैक्स क्रेडिट मिले और लेट फीस व नोटिस से बचाव हो।",
      benefits: [
        "फाइलिंग से पहले खरीद बिल और GSTR-2B का पूरा मिलान",
        "11 तारीख (GSTR-1) और 20 तारीख (GSTR-3B) से पहले रिटर्न",
        "समय पर रिमाइंडर और सालाना रिटर्न (GSTR-9) की तैयारी",
      ],
      documents: [
        "महीने या तिमाही के बिक्री और ई-वे बिल",
        "खरीद और खर्च के बिल",
        "मिलान के लिए बैंक स्टेटमेंट",
      ],
      faqs: [
        {
          question: "मासिक GST रिटर्न की आखिरी तारीख क्या होती है?",
          answer:
            "मासिक टैक्सपेयर्स के लिए GSTR-1 अगले महीने की 11 तारीख और GSTR-3B अगले महीने की 20 तारीख तक जमा होता है।",
        },
        {
          question: "क्या आप Nil GST रिटर्न और QRMP तिमाही फाइलिंग भी करते हैं?",
          answer:
            "हाँ। हम Nil रिटर्न, मासिक रिटर्न और तिमाही QRMP फाइलिंग तीनों संभालते हैं और तारीख से 3–5 दिन पहले याद दिलाते हैं।",
        },
      ],
    },
  },
  {
    slug: "itr-filing",
    title: "Income Tax Return (ITR)",
    seoTitle: "Income Tax Return (ITR) Filing in Pakur",
    seoDescription:
      "Accurate ITR-1 to ITR-6 filing in Pakur, Jharkhand with Form 26AS, AIS & TIS verification. Tax filing for salaried staff, traders, contractors & firms.",
    shortDescription: "Clean tax filing for salaried staff, shop owners, and firms.",
    category: "taxation",
    featured: true,
    cardLabel: "ITR-1 to ITR-6",
    cardSublabel: "26AS & AIS Check",
    description:
      "We check your Form 26AS, AIS, and TIS against bank and TDS records, claim valid deductions, and file ITR-1 through ITR-6 accurately so you get quick refunds and loan-ready acknowledgements.",
    benefits: [
      "Form 26AS, AIS, and TIS checked to prevent mismatch notices",
      "Valid deductions claimed for maximum legal tax saving",
      "Quick e-verification and refund status tracking",
    ],
    documents: [
      "PAN Card & Aadhaar Card",
      "Form 16 or salary slips (for job holders)",
      "Statements of all bank accounts for the year",
      "LIC, PPF, housing loan, or health insurance receipts",
    ],
    faqs: [
      {
        question: "Why should I file an ITR even if my income is below the taxable limit?",
        answer:
          "Regular ITR acknowledgements are required by banks for home, vehicle, or Mudra/CC business loans, and help you claim TDS refunds deducted on bank interest or contractor bills.",
      },
      {
        question: "What is the standard ITR filing due date?",
        answer:
          "For non-audit individuals and small businesses, the standard due date is 31st July. For tax-audit companies and firms, it is 31st October.",
      },
    ],
    hi: {
      title: "इनकम टैक्स रिटर्न (ITR)",
      shortDescription: "नौकरीपेशा, दुकानदार और बिज़नेस के लिए सही ITR फाइलिंग।",
      cardLabel: "ITR-1 से ITR-6",
      cardSublabel: "26AS और AIS जांच",
      description:
        "हम आपका Form 26AS, AIS और TIS चेक करते हैं, सही टैक्स छूट जोड़ते हैं और ITR-1 से ITR-6 तक रिटर्न फाइल करते हैं।",
      benefits: [
        "टैक्स नोटिस से बचने के लिए 26AS, AIS और TIS का मिलान",
        "कानूनी नियमों के तहत पूरा टैक्स बचत लाभ",
        "तेज़ ई-वेरिफिकेशन और रिफंड स्टेटस की जानकारी",
      ],
      documents: [
        "पैन कार्ड और आधार कार्ड",
        "Form 16 या सैलरी स्लिप (नौकरीपेशा के लिए)",
        "पूरे साल के सभी बैंक खातों का स्टेटमेंट",
        "LIC, PPF, होम लोन या हेल्थ इंश्योरेंस की रसीद",
      ],
      faqs: [
        {
          question: "अगर मेरी आय टैक्स सीमा से कम है तो भी ITR क्यों भरना चाहिए?",
          answer:
            "बैंक लोन (होम, कार या बिज़नेस लोन) के लिए पिछले 3 साल का ITR ज़रूरी होता है, और कटे हुए TDS का रिफंड पाने के लिए भी ITR भरना पड़ता है।",
        },
        {
          question: "ITR फाइल करने की सामान्य आखिरी तारीख क्या है?",
          answer:
            "सामान्य नौकरीपेशा और बिना ऑडिट वाले व्यापारियों के लिए 31 जुलाई, और ऑडिट केस (कंपनी/बड़े बिज़नेस) के लिए 31 अक्टूबर है।",
        },
      ],
    },
  },
  {
    slug: "accounting-bookkeeping",
    title: "Accounting & Bookkeeping",
    seoTitle: "Accounting & Tally Bookkeeping in Pakur",
    seoDescription:
      "Daily Tally entries, ledger management, and bank reconciliation (BRS) in Pakur for shops, stone crushers, wholesalers, and contractors.",
    shortDescription: "Clear daily books, Tally entries, and bank matching for your shop or firm.",
    category: "accounting",
    featured: true,
    cardLabel: "Ledgers & Tally BRS",
    cardSublabel: "Audit-Ready Books",
    description:
      "We keep your sales, purchase, cash, and bank entries up to date in Tally with monthly bank reconciliation (BRS) so you know your real profit and stay audit-ready.",
    benefits: [
      "Clean Tally entries and bank statement matching (BRS)",
      "Simple monthly reports showing profit, party balances, and expenses",
      "Books kept ready for year-end audit and GST/ITR filing",
    ],
    documents: [
      "Bank statements and passbooks",
      "Cash expense slips and vouchers",
      "Sales and purchase bills",
    ],
    faqs: [
      {
        question: "Do I have to bring physical registers to Pakur every day?",
        answer:
          "No. You can send photos or PDFs of bank statements and bills weekly or monthly on WhatsApp, or drop physical files at our Bus Stand or Harindanga Bazar office.",
      },
      {
        question: "Do you maintain books for stone crushers, petrol pumps, and wholesale traders?",
        answer:
          "Yes. We maintain stock, party ledgers, transport/royalty expenses, and GST-linked Tally accounts for traders and industrial units across Pakur and nearby districts.",
      },
    ],
    hi: {
      title: "अकाउंटिंग और बही-खाता",
      shortDescription: "आपकी दुकान या फर्म का साफ़ हिसाब, टैली एंट्री और बैंक मिलान।",
      cardLabel: "लेजर और टैली BRS",
      cardSublabel: "ऑडिट के लिए तैयार",
      description:
        "हम आपकी बिक्री, खरीद, नकद और बैंक खाते का हिसाब टैली में अपडेट रखते हैं ताकि आपको हर महीने सही मुनाफ़ा दिखे।",
      benefits: [
        "सही टैली एंट्री और बैंक स्टेटमेंट मिलान (BRS)",
        "मुनाफ़ा, पार्टी बकाया और खर्च समझने के लिए आसान मासिक रिपोर्ट",
        "साल के अंत में ऑडिट और टैक्स फाइलिंग के लिए तैयार खाते",
      ],
      documents: [
        "बैंक स्टेटमेंट और पासबुक",
        "नकद खर्च की पर्चियां और वाउचर",
        "बिक्री और खरीद के बिल",
      ],
      faqs: [
        {
          question: "क्या मुझे रोज़ रजिस्टर लेकर पाकुड़ ऑफिस आना होगा?",
          answer:
            "नहीं। आप हर हफ्ते या महीने WhatsApp पर बिल और बैंक स्टेटमेंट की कॉपी भेज सकते हैं, या बस स्टैंड / हरिणडांगा बाज़ार ऑफिस में फाइल दे सकते हैं।",
        },
        {
          question: "क्या आप क्रशर, ट्रांसपोर्ट और थोक व्यापारियों का भी हिसाब रखते हैं?",
          answer:
            "हाँ। हम स्टोन क्रशर, कॉन्ट्रैक्टर, थोक व्यापारियों और दुकानों के लिए पूरा स्टॉक, पार्टी लेजर और GST टैली अकाउंटिंग संभालते हैं।",
        },
      ],
    },
  },
  {
    slug: "balance-sheet-finalization",
    title: "Balance Sheet & CMA Reports",
    seoTitle: "Balance Sheet & CMA Project Reports in Pakur",
    seoDescription:
      "Balance sheet finalization, P&L statements, and CMA bank loan project reports in Pakur prepared by CMA Finalist Md Asad Ansari.",
    shortDescription: "Final accounts and bank loan CMA reports prepared by a CMA Finalist.",
    category: "accounting",
    featured: false,
    cardLabel: "P&L & Bank CMA",
    cardSublabel: "Loan Ready Reports",
    description:
      "We prepare Trading, Profit & Loss accounts, Balance Sheets, and detailed CMA Data / Project Reports accepted by SBI, Bank of India, JRGB, and private banks for CC limits and PMEGP/Mudra/MSME loans.",
    benefits: [
      "Prepared by a CMA Finalist with accurate financial ratios (DSCR, Current Ratio)",
      "Ready for public and private bank CC limits, renewals, and term loans",
      "3-to-5-year cash-flow projections tailored to your business",
    ],
    documents: [
      "Last 2–3 years ITR and financial statements (for existing businesses)",
      "12-month bank statement and GST turnover summary",
      "Quotation for machinery, stock plan, or expansion details",
      "KYC (PAN, Aadhaar, Udyam certificate)",
    ],
    faqs: [
      {
        question: "What is a CMA report and when do banks require it?",
        answer:
          "Credit Monitoring Arrangement (CMA) data presents your past financial performance alongside 3–5 year projections. Banks require it for Cash Credit (CC) limits, limit enhancements, and term loans.",
      },
      {
        question: "How long does it take to prepare a CMA report in Pakur?",
        answer:
          "Once we receive your bank statements, GST figures, and loan requirement details, a complete CMA and project report is usually prepared within 2 to 4 working days.",
      },
    ],
    hi: {
      title: "बैलेंस शीट और CMA रिपोर्ट",
      shortDescription: "CMA फाइनलिस्ट द्वारा तैयार बैलेंस शीट और बैंक लोन CMA रिपोर्ट।",
      cardLabel: "P&L और बैंक CMA",
      cardSublabel: "लोन के लिए रिपोर्ट",
      description:
        "हम प्रॉफिट एंड लॉस, बैलेंस शीट और CMA प्रोजेक्ट रिपोर्ट बनाते हैं जो SBI, Bank of India, JRGB और प्राइवेट बैंकों के CC लिमिट व बिज़नेस लोन में मान्य होती हैं।",
      benefits: [
        "CMA फाइनलिस्ट द्वारा सटीक रेशियो और हिसाब के साथ तैयार",
        "सरकारी व प्राइवेट बैंकों के लोन, रिन्यूअल और CC लिमिट के लिए उपयोगी",
        "आपके बिज़नेस के अनुसार अगले 3 से 5 साल का कैश-फ्लो प्लान",
      ],
      documents: [
        "पिछले 2–3 साल का ITR और बैलेंस शीट (पुराने बिज़नेस के लिए)",
        "12 महीने का बैंक स्टेटमेंट और GST टर्नओवर",
        "मशीनरी या स्टॉक विस्तार का कोटेशन",
        "पैन, आधार और उद्यम सर्टिफिकेट",
      ],
      faqs: [
        {
          question: "बैंक लोन के लिए CMA रिपोर्ट क्यों मांगते हैं?",
          answer:
            "CMA रिपोर्ट में आपके पिछले खाते और अगले 3–5 साल के मुनाफ़े का अनुमान होता है, जिससे बैंक आपकी CC लिमिट या टर्म लोन तय करते हैं।",
        },
        {
          question: "CMA प्रोजेक्ट रिपोर्ट बनने में कितना समय लगता है?",
          answer:
            "जरूरी कागज़ और बैंक स्टेटमेंट मिलने के बाद आमतौर पर 2 से 4 कार्य दिवस में पूरी रिपोर्ट तैयार हो जाती है।",
        },
      ],
    },
  },
  {
    slug: "audit-assurance",
    title: "Audit & Statutory Compliance",
    seoTitle: "Tax Audit & Financial Audit Support in Pakur",
    seoDescription:
      "Pre-audit ledger verification, GST reconciliation, and Tax Audit / Statutory Audit file preparation in Pakur, Jharkhand.",
    shortDescription: "Audit-ready schedules, ledger cleanup, and compliance verification.",
    category: "accounting",
    featured: false,
    cardLabel: "Audit File Prep",
    cardSublabel: "Tax & Statutory",
    description:
      "We organize your vouchers, reconcile GST returns with books, verify TDS deductions, and prepare complete audit schedules for businesses crossing tax-audit or statutory audit thresholds.",
    benefits: [
      "Full Tally-to-GST (GSTR-1/2B/3B) and 26AS/AIS reconciliation",
      "Fixed asset register, depreciation schedules, and party confirmations",
      "Smooth coordination so your audit finishes before the October deadline",
    ],
    documents: [
      "Complete Tally data or accounting ledgers for the financial year",
      "All bank statements, loan sanction letters, and interest certificates",
      "Sales, purchase, and TDS challan records",
    ],
    faqs: [
      {
        question: "When is a Tax Audit required under the Income Tax Act?",
        answer:
          "Generally when business turnover exceeds ₹1 Crore (or ₹10 Crore if 95%+ receipts and payments are digital), or when declaring profits below presumptive limits under Section 44AD/44ADA.",
      },
      {
        question: "Do you help NGOs and Societies prepare annual audit accounts?",
        answer:
          "Yes. We prepare Receipts & Payments, Income & Expenditure accounts, and Balance Sheets needed for Society, Trust, and 12A/80G annual renewals.",
      },
    ],
    hi: {
      title: "ऑडिट और वैधानिक सहायता",
      shortDescription: "टैक्स ऑडिट और वैधानिक ऑडिट के लिए खातों की पूरी तैयारी व मिलान।",
      cardLabel: "ऑडिट फाइल तैयारी",
      cardSublabel: "टैक्स व संस्था ऑडिट",
      description:
        "हम आपके वाउचर व्यवस्थित करते हैं, GST और TDS का किताबों से मिलान करते हैं और टैक्स ऑडिट व संस्था ऑडिट के लिए पूरी फाइल तैयार करते हैं।",
      benefits: [
        "टैली, GST (GSTR-1/2B/3B) और 26AS/AIS का पूरा मिलान",
        "फिक्स्ड एसेट, डेप्रिसिएशन और पार्टी कन्फर्मेशन शेड्यूल",
        "अक्टूबर की आखिरी तारीख से पहले समय पर ऑडिट फाइल तैयारी",
      ],
      documents: [
        "पूरे वित्त वर्ष का टैली डेटा या बही-खाता",
        "सभी बैंक स्टेटमेंट और लोन ब्याज सर्टिफिकेट",
        "बिक्री, खरीद और TDS चालान रिकॉर्ड",
      ],
      faqs: [
        {
          question: "इनकम टैक्स कानून के तहत टैक्स ऑडिट कब ज़रूरी होता है?",
          answer:
            "आमतौर पर जब व्यापार का सालाना टर्नओवर ₹1 करोड़ (डिजिटल लेनदेन 95%+ होने पर ₹10 करोड़) से अधिक हो, या धारा 44AD/44ADA से कम मुनाफ़ा दिखाया जाए।",
        },
        {
          question: "क्या आप NGO और सोसाइटी का सालाना ऑडिट हिसाब भी तैयार करते हैं?",
          answer:
            "हाँ। हम सोसाइटी, ट्रस्ट और 12A/80G के लिए रिसिप्ट एंड पेमेंट, इनकम-एक्सपेंडिचर और बैलेंस शीट तैयार करते हैं।",
        },
      ],
    },
  },
  {
    slug: "company-incorporation",
    title: "Company & LLP Registration",
    seoTitle: "Private Limited & LLP Registration in Pakur",
    seoDescription:
      "Register a Private Limited Company, OPC, or LLP in Pakur, Jharkhand via MCA SPICe+. DSC, DIN, MOA/AOA, PAN & TAN handled end-to-end.",
    shortDescription: "Set up a Private Limited, OPC, or LLP company on the MCA portal.",
    category: "registration",
    featured: true,
    cardLabel: "Pvt Ltd, OPC & LLP",
    cardSublabel: "MCA SPICe+ Setup",
    description:
      "We handle company name approval (RUN/SPICe+), DSC, DIN, MOA & AOA drafting, and your Certificate of Incorporation with PAN, TAN, EPFO, and ESIC registration.",
    benefits: [
      "Protects personal assets with limited liability status",
      "Includes PAN, TAN, EPFO, ESIC, and bank setup via SPICe+",
      "Clear advice on share structure and director roles",
    ],
    documents: [
      "PAN and Aadhaar of all directors or partners",
      "Voter ID, Passport, or Driving License + bank statement",
      "Registered office electricity bill, rent agreement, and owner NOC",
    ],
    faqs: [
      {
        question: "How many directors are needed for a Private Limited Company vs OPC?",
        answer:
          "A Private Limited Company or LLP needs at least 2 directors/partners, while a One Person Company (OPC) can be started by 1 director with 1 nominee.",
      },
      {
        question: "Can I use a Pakur residential or shop address as my registered office?",
        answer:
          "Yes. Any valid residential or commercial address in Jharkhand with a recent electricity bill and owner NOC can serve as the registered office.",
      },
    ],
    hi: {
      title: "कंपनी और LLP रजिस्ट्रेशन",
      shortDescription: "MCA पोर्टल पर प्राइवेट लिमिटेड, OPC या LLP कंपनी शुरू करें।",
      cardLabel: "Pvt Ltd, OPC और LLP",
      cardSublabel: "MCA SPICe+ सेटअप",
      description:
        "नाम की मंज़ूरी, DSC, DIN, MOA/AOA ड्राफ्टिंग से लेकर रजिस्ट्रेशन सर्टिफिकेट, PAN और TAN तक पूरा काम हम संभालते हैं।",
      benefits: [
        "लिमिटेड लायबिलिटी के साथ बिज़नेस को कानूनी सुरक्षा",
        "SPICe+ के ज़रिए PAN, TAN, PF, ESI और बैंक खाता सेटअप",
        "शेयर और डायरेक्टर की भूमिका पर साफ़ मार्गदर्शन",
      ],
      documents: [
        "सभी डायरेक्टर या पार्टनर का पैन और आधार कार्ड",
        "वोटर आईडी, पासपोर्ट या ड्राइविंग लाइसेंस और बैंक स्टेटमेंट",
        "ऑफिस का बिजली बिल, किरायानामा और मकान मालिक की NOC",
      ],
      faqs: [
        {
          question: "प्राइवेट लिमिटेड कंपनी और OPC में कितने डायरेक्टर चाहिए?",
          answer:
            "प्राइवेट लिमिटेड कंपनी या LLP के लिए कम से कम 2 व्यक्ति ज़रूरी हैं, जबकि One Person Company (OPC) सिर्फ 1 डायरेक्टर से शुरू हो सकती है।",
        },
        {
          question: "क्या पाकुड़ के घर या दुकान के पते को कंपनी का ऑफिस पता बना सकते हैं?",
          answer:
            "हाँ। झारखंड के किसी भी वैध घर या दुकान के बिजली बिल और मालिक की NOC से रजिस्टर्ड ऑफिस बनाया जा सकता है।",
        },
      ],
    },
  },
  {
    slug: "partnership-registration",
    title: "Partnership Firm Registration",
    seoTitle: "Partnership Firm & Deed Registration in Pakur",
    seoDescription:
      "Partnership deed drafting and firm registration in Pakur with PAN, GST, Udyam, and bank current account documentation.",
    shortDescription: "Draft your partnership deed and register your firm for bank and tender work.",
    category: "registration",
    featured: false,
    cardLabel: "Deed & Firm PAN",
    cardSublabel: "2+ Partners Setup",
    description:
      "We draft clear partnership deeds covering profit sharing, capital, and signing authority, assist with Registrar of Firms registration, and complete Firm PAN and GST setup.",
    benefits: [
      "Custom partnership deed drafted clearly for banks and tenders",
      "Firm PAN card, GST registration, and MSME Udyam included as needed",
      "Guidance on Registrar of Firms (ROF) filing in Jharkhand",
    ],
    documents: [
      "PAN & Aadhaar of all partners",
      "Passport-size photos of partners",
      "Business place electricity bill, rent deed, and NOC",
      "Agreed capital ratio and profit-sharing terms",
    ],
    faqs: [
      {
        question: "Is registering with the Registrar of Firms necessary or is a notarized deed enough?",
        answer:
          "A notarized deed gets you a Firm PAN and bank account, while Registrar of Firms (ROF) registration gives stronger legal rights to enforce contracts in court and participate in government tenders.",
      },
      {
        question: "How long does Partnership PAN and GST registration take?",
        answer:
          "Once the partnership deed is executed, Firm PAN usually arrives in 5–7 working days and GST follows within another 3–7 working days.",
      },
    ],
    hi: {
      title: "पार्टनरशिप फर्म रजिस्ट्रेशन",
      shortDescription: "पार्टनरशिप डीड तैयार करवाएं और फर्म PAN व रजिस्ट्रेशन पाएं।",
      cardLabel: "डीड और फर्म PAN",
      cardSublabel: "2+ पार्टनर सेटअप",
      description:
        "हम मुनाफ़े के हिस्से और पूंजी की शर्तों के साथ साफ़ पार्टनरशिप डीड तैयार करते हैं और फर्म PAN, GST व रजिस्ट्रार ऑफ फर्म्स (ROF) प्रक्रिया पूरी करते हैं।",
      benefits: [
        "बैंक और टेंडर के लिए साफ़ व सटीक पार्टनरशिप डीड ड्राफ्टिंग",
        "ज़रूरत के अनुसार फर्म PAN, GST और MSME उद्यम सेटअप",
        "झारखंड में रजिस्ट्रार ऑफ फर्म्स (ROF) रजिस्ट्रेशन मार्गदर्शन",
      ],
      documents: [
        "सभी पार्टनर का पैन और आधार कार्ड",
        "सभी पार्टनर के पासपोर्ट साइज फोटो",
        "ऑफिस/दुकान का बिजली बिल, किरायानामा और NOC",
        "पूंजी और मुनाफ़े के हिस्से का विवरण",
      ],
      faqs: [
        {
          question: "क्या नोटरी डीड काफी है या रजिस्ट्रार ऑफ फर्म्स (ROF) ज़रूरी है?",
          answer:
            "नोटरी डीड से फर्म का PAN और बैंक खाता खुल जाता है, लेकिन सरकारी टेंडर और कानूनी सुरक्षा के लिए ROF रजिस्ट्रेशन ज़्यादा मजबूत माना जाता है।",
        },
        {
          question: "फर्म PAN और GST बनने में कितना समय लगता है?",
          answer:
            "डीड बनने के बाद फर्म PAN आमतौर पर 5–7 कार्य दिवस और GST अगले 3–7 कार्य दिवस में आ जाता है।",
        },
      ],
    },
  },
  {
    slug: "ngo-trust-registration",
    title: "NGO, Trust & 12A/80G Setup",
    seoTitle: "NGO, Trust, 12A, 80G & Darpan Registration in Pakur",
    seoDescription:
      "Trust, Society & Section 8 NGO registration, NITI Aayog Darpan ID, CSR-1, and 12A & 80G tax exemption filings in Pakur & Santhal Pargana.",
    shortDescription: "Register Trusts, Societies, or Section 8 NGOs with Darpan, 12A & 80G.",
    category: "registration",
    featured: false,
    cardLabel: "NGO, 12A & 80G",
    cardSublabel: "Darpan & CSR-1",
    description:
      "We draft Trust Deeds or Society/Section 8 bylaws, help obtain NITI Aayog NGO Darpan IDs, and file Income Tax Form 10A/10AB for 12A and 80G tax-exemption certificates and MCA CSR-1.",
    benefits: [
      "Complete drafting of Trust Deed, MOA, and Rules & Regulations",
      "NITI Aayog NGO Darpan & MCA CSR-1 registration for grant eligibility",
      "Form 10A / 10AB filing for 12A tax exemption and 80G donor deductions",
    ],
    documents: [
      "PAN, Aadhaar, and photos of trustees/members (minimum 2 for Trust, 7 for Society)",
      "Registered office electricity bill and owner NOC",
      "Aims, objectives, and social activity details of the organization",
    ],
    faqs: [
      {
        question: "What is the difference between a Trust, Society, and Section 8 Company?",
        answer:
          "A Trust is quick to register locally with at least 2 trustees; a Society needs 7+ members under the Societies Registration Act; a Section 8 Company is centrally registered with the MCA for larger national/CSR credibility.",
      },
      {
        question: "Why are 12A, 80G, and NGO Darpan important?",
        answer:
          "12A exempts the NGO's surplus income from tax, 80G lets donors claim tax deductions on donations, and NGO Darpan ID is mandatory for government grants and e-Anudaan applications.",
      },
    ],
    hi: {
      title: "NGO, ट्रस्ट और 12A/80G सेटअप",
      shortDescription: "ट्रस्ट, सोसाइटी, Section 8 NGO, दर्पण ID और 12A/80G रजिस्ट्रेशन।",
      cardLabel: "NGO, 12A व 80G",
      cardSublabel: "दर्पण और CSR-1",
      description:
        "हम ट्रस्ट डीड या सोसाइटी बायलॉज तैयार करते हैं, नीति आयोग NGO दर्पण ID बनवाते हैं और 12A, 80G टैक्स छूट तथा CSR-1 फाइलिंग में पूरी मदद करते हैं।",
      benefits: [
        "ट्रस्ट डीड, MOA और नियमों की पूरी ड्राफ्टिंग",
        "सरकारी अनुदान के लिए नीति आयोग NGO दर्पण और MCA CSR-1",
        "12A टैक्स छूट और 80G डोनर छूट के लिए फॉर्म 10A/10AB फाइलिंग",
      ],
      documents: [
        "ट्रस्टियों/सदस्यों का पैन, आधार और फोटो (ट्रस्ट में कम से कम 2, सोसाइटी में 7)",
        "संस्था कार्यालय का बिजली बिल और मालिक की NOC",
        "संस्था के मुख्य उद्देश्य और सामाजिक कार्यों का विवरण",
      ],
      faqs: [
        {
          question: "ट्रस्ट, सोसाइटी और Section 8 कंपनी में क्या अंतर है?",
          answer:
            "ट्रस्ट कम से कम 2 लोगों से जल्दी बनता है, सोसाइटी में 7+ सदस्य लगते हैं, और Section 8 कंपनी MCA के तहत राष्ट्रीय व CSR फंडिंग के लिए रजिस्टर होती है।",
        },
        {
          question: "12A, 80G और NGO दर्पण ID क्यों ज़रूरी हैं?",
          answer:
            "12A से NGO की आय पर टैक्स नहीं लगता, 80G से दानदाताओं को टैक्स छूट मिलती है, और सरकारी अनुदान व e-Anudaan के लिए दर्पण ID अनिवार्य है।",
        },
      ],
    },
  },
  {
    slug: "msme-registration",
    title: "MSME / Udyam Registration",
    seoTitle: "MSME Udyam Registration in Pakur, Jharkhand",
    seoDescription:
      "Official Govt MSME Udyam certificate in Pakur for shops, mills, crushers & startups. Unlock Mudra loans, subsidies & tender benefits.",
    shortDescription: "Official Udyam certificate for small businesses and local traders.",
    category: "licenses",
    featured: false,
    cardLabel: "Udyam Certificate",
    cardSublabel: "Govt MSME Benefits",
    description:
      "Quick registration on the Government Udyam portal with accurate NIC activity codes so your business qualifies for priority bank loans, interest subsidies, and MSME tender exemptions.",
    benefits: [
      "Helps you apply for priority bank loans and lower interest rates",
      "Legal protection against delayed payments from large buyers (MSME Samadhaan)",
      "EMD exemption in tenders and subsidy support on trademark/ISO fees",
    ],
    documents: [
      "Aadhaar Card (linked with mobile number for OTP)",
      "PAN Card of owner or business entity",
      "Bank account number, IFSC, and business start date",
    ],
    faqs: [
      {
        question: "Does a small shop or service business in Pakur qualify for Udyam registration?",
        answer:
          "Yes. Retail/wholesale traders, service providers, workshops, contractors, and manufacturers can all obtain an Udyam Registration Certificate based on investment and turnover.",
      },
      {
        question: "How fast is the Udyam certificate generated?",
        answer:
          "Once Aadhaar OTP verification and NIC code selection are complete, the Udyam certificate is usually issued the same day.",
      },
    ],
    hi: {
      title: "MSME / उद्यम रजिस्ट्रेशन",
      shortDescription: "छोटे व्यापारियों और दुकानदारों के लिए सरकारी उद्यम सर्टिफिकेट।",
      cardLabel: "उद्यम सर्टिफिकेट",
      cardSublabel: "MSME सरकारी लाभ",
      description:
        "उद्यम पोर्टल पर सही NIC कोड के साथ तेज़ रजिस्ट्रेशन, जिससे आपको कम ब्याज वाले लोन, टेंडर छूट और सरकारी सब्सिडी का लाभ मिल सके।",
      benefits: [
        "कम ब्याज दर और आसान बैंक लोन (मुद्रा/PMEGP) में मदद",
        "बकाया भुगतान में देरी से कानूनी सुरक्षा (MSME समाधान)",
        "सरकारी टेंडर EMD छूट और ट्रेडमार्क फीस में सब्सिडी पात्रता",
      ],
      documents: [
        "मोबाइल नंबर से लिंक आधार कार्ड (OTP के लिए)",
        "मालिक या फर्म का पैन कार्ड",
        "बैंक खाता नंबर, IFSC कोड और बिज़नेस शुरू करने की तारीख",
      ],
      faqs: [
        {
          question: "क्या पाकुड़ की छोटी दुकान या सर्विस बिज़नेस को भी उद्यम सर्टिफिकेट मिल सकता है?",
          answer:
            "हाँ। खुदरा व थोक व्यापारी, सर्विस प्रोवाइडर, ठेकेदार और छोटे उद्योग सभी उद्यम रजिस्ट्रेशन करवा सकते हैं।",
        },
        {
          question: "उद्यम सर्टिफिकेट कितने दिन में मिल जाता है?",
          answer:
            "आधार OTP और सही NIC कोड भरने के बाद सर्टिफिकेट आमतौर पर उसी दिन प्राप्त हो जाता है।",
        },
      ],
    },
  },
  {
    slug: "fssai-license",
    title: "FSSAI Food License",
    seoTitle: "FSSAI Food License Registration in Pakur",
    seoDescription:
      "FSSAI Basic Registration and State License filing in Pakur for kirana shops, restaurants, sweet shops, bakeries, dairy & food manufacturers.",
    shortDescription: "Food safety registration for restaurants, grocery shops, and food units.",
    category: "licenses",
    featured: false,
    cardLabel: "Basic & State License",
    cardSublabel: "Food Safety Filing",
    description:
      "We file your FoSCoS FSSAI Basic Registration (up to ₹12 Lakh turnover) or State License application with the required shop details and food category codes.",
    benefits: [
      "Correct selection between Basic Registration and State License",
      "FoSCoS portal application, fee challan, and query response handled",
      "Mandatory compliance for Swiggy/Zomato onboarding and packaged foods",
    ],
    documents: [
      "PAN, Aadhaar, and passport photo of food business operator",
      "Shop electricity bill, rent agreement, or property paper",
      "List of food categories handled (plus layout plan for State License)",
    ],
    faqs: [
      {
        question: "Who needs an FSSAI Basic Registration vs State License?",
        answer:
          "Petty food businesses, kirana stores, dhabas, and small sweet shops with turnover up to ₹12 Lakhs/year need Basic Registration; larger restaurants, caterers, and food units above ₹12 Lakhs need a State License.",
      },
      {
        question: "For how many years can an FSSAI license be issued?",
        answer:
          "You can choose validity from 1 to 5 years at the time of application and renew before expiry to avoid daily late penalties.",
      },
    ],
    hi: {
      title: "FSSAI फ़ूड लाइसेंस",
      shortDescription: "होटल, किराना दुकान और फ़ूड बिज़नेस के लिए ज़रूरी फ़ूड लाइसेंस।",
      cardLabel: "बेसिक व स्टेट लाइसेंस",
      cardSublabel: "फ़ूड सेफ्टी फाइलिंग",
      description:
        "हम FoSCoS पोर्टल पर ज़रूरी दुकान विवरण और फ़ूड कैटेगरी कोड के साथ आपका FSSAI बेसिक या स्टेट लाइसेंस आवेदन जमा करते हैं।",
      benefits: [
        "बेसिक रजिस्ट्रेशन और स्टेट लाइसेंस का सही चयन",
        "FoSCoS पोर्टल आवेदन, चालान और क्वेरी का समाधान",
        "ऑनलाइन फ़ूड डिलीवरी और पैक्ड फ़ूड बिक्री के लिए जरूरी लाइसेंस",
      ],
      documents: [
        "व्यवसायी का पैन, आधार और पासपोर्ट फोटो",
        "दुकान का बिजली बिल, किरायानामा या मालिक का कागज़",
        "खाद्य पदार्थों की सूची (स्टेट लाइसेंस के लिए लेआउट प्लान)",
      ],
      faqs: [
        {
          question: "FSSAI बेसिक रजिस्ट्रेशन और स्टेट लाइसेंस में क्या फर्क है?",
          answer:
            "सालाना ₹12 लाख तक टर्नओवर वाली किराना दुकान, ढाबा और मिठाई दुकान के लिए बेसिक रजिस्ट्रेशन, और ₹12 लाख से ऊपर के होटल व फ़ूड यूनिट के लिए स्टेट लाइसेंस लगता है।",
        },
        {
          question: "FSSAI लाइसेंस कितने साल के लिए बनता है?",
          answer:
            "आवेदन करते समय आप 1 से 5 साल तक की वैधता चुन सकते हैं और समाप्त होने से पहले रिन्यू करवा सकते हैं।",
        },
      ],
    },
  },
  {
    slug: "trademark-registration",
    title: "Trademark Registration",
    seoTitle: "Trademark & Brand Name Registration in Pakur",
    seoDescription:
      "Protect your shop name, brand, and logo across India with IP India trademark search, TM-A class filing, and objection replies.",
    shortDescription: "Protect your shop name, logo, and brand identity across India.",
    category: "licenses",
    featured: false,
    cardLabel: "IP India Registry",
    cardSublabel: "Name & Logo Search",
    description:
      "We check IP India public trademark records for conflicting names, pick the right Nice classes (1–45), file your TM-A application, and assist with registry examination notices.",
    benefits: [
      "Detailed IP India public search before filing to reduce objection risk",
      "MSME / Udyam 50% government fee rebate eligibility check",
      "Use the ™ symbol shortly after filing acknowledgement",
    ],
    documents: [
      "Applicant PAN, Aadhaar, and address proof",
      "Brand name and high-resolution logo (if registering a device mark)",
      "MSME / Udyam certificate (to avail 50% govt fee discount)",
      "Signed authorization (TM-48) and first-use proof if already in use",
    ],
    faqs: [
      {
        question: "Do small businesses save money on trademark government fees with Udyam?",
        answer:
          "Yes. Individuals, startups, and MSME Udyam-registered businesses pay ₹4,500 government fee per class instead of ₹9,000 for non-MSME companies.",
      },
      {
        question: "When can I start using the ™ symbol?",
        answer:
          "You can use the ™ symbol as soon as your TM-A application is filed and receipt is generated; ® is used after final registration.",
      },
    ],
    hi: {
      title: "ट्रेडमार्क रजिस्ट्रेशन",
      shortDescription: "पूरे भारत में अपने बिज़नेस के नाम और लोगो को कानूनी सुरक्षा दें।",
      cardLabel: "IP इंडिया रजिस्ट्री",
      cardSublabel: "नाम व लोगो सुरक्षा",
      description:
        "हम IP इंडिया पोर्टल पर नाम की उपलब्धता जांचते हैं, सही क्लास चुनकर TM-A आवेदन करते हैं और सरकारी नोटिस का जवाब देने में मदद करते हैं।",
      benefits: [
        "फाइलिंग से पहले पब्लिक सर्च ताकि ऑब्जेक्शन का जोखिम कम रहे",
        "MSME / उद्यम होने पर सरकारी फीस में 50% छूट का लाभ",
        "आवेदन रसीद मिलते ही ™ चिह्न इस्तेमाल करने का अधिकार",
      ],
      documents: [
        "आवेदक का पैन, आधार और पता प्रमाण",
        "ब्रांड का नाम और साफ लोगो इमेज",
        "MSME / उद्यम सर्टिफिकेट (50% सरकारी फीस छूट के लिए)",
        "हस्ताक्षरित फॉर्म TM-48",
      ],
      faqs: [
        {
          question: "क्या उद्यम सर्टिफिकेट होने पर ट्रेडमार्क की सरकारी फीस कम लगती है?",
          answer:
            "हाँ। व्यक्तिगत आवेदक और MSME/उद्यम रजिस्टर्ड फर्म के लिए प्रति क्लास सरकारी फीस ₹4,500 लगती है, जबकि बड़ी कंपनियों के लिए ₹9,000 है।",
        },
        {
          question: "मैं अपने नाम के साथ ™ चिह्न कब से लगा सकता हूँ?",
          answer:
            "TM-A आवेदन जमा होने और रसीद मिलने के तुरंत बाद आप ™ लगा सकते हैं; फाइनल सर्टिफिकेट आने पर ® लगाया जाता है।",
        },
      ],
    },
  },
  {
    slug: "dsc-registration",
    title: "Digital Signature (DSC)",
    seoTitle: "Class 3 Digital Signature (DSC) in Pakur",
    seoDescription:
      "Fast Class 3 Digital Signature Certificate (DSC) with USB token in Pakur for e-tenders, GST, Income Tax audit, and MCA company filings.",
    shortDescription: "Class 3 DSC & USB e-token for e-tenders, MCA, GST, and ITR.",
    category: "licenses",
    featured: false,
    cardLabel: "Class 3 USB Token",
    cardSublabel: "E-Tender, MCA & GST",
    description:
      "We issue Class 3 Individual and Organization Digital Signature Certificates (Signing + Encryption) on secure FIPS USB tokens with quick video KYC for contractors, directors, and tax filings.",
    benefits: [
      "Signing + Encryption combo DSC ready for Jharkhand & Central e-tenders",
      "Same-day paperless video KYC & e-Sign setup",
      "1-year, 2-year, and 3-year validity options with portal mapping help",
    ],
    documents: [
      "PAN Card & Aadhaar Card (with Aadhaar-linked mobile for OTP)",
      "Active email address and mobile number for video verification",
      "Company/Firm authorization & GST/Incorporation copy (for Organization DSC)",
    ],
    faqs: [
      {
        question: "Which DSC is required for Jharkhand e-tenders (jharkhandtenders.gov.in)?",
        answer:
          "Government e-procurement portals require a Class 3 Combo DSC (both Signing and Encryption certificates) stored on a FIPS-certified USB crypto token.",
      },
      {
        question: "How quickly can I get a Digital Signature in Pakur?",
        answer:
          "With Aadhaar-linked mobile OTP and 2-minute mobile video KYC, DSC approval typically completes within a few hours on working days.",
      },
    ],
    hi: {
      title: "डिजिटल सिग्नेचर (DSC)",
      shortDescription: "ई-टेंडर, MCA कंपनी, GST और टैक्स ऑडिट के लिए Class 3 DSC टोकन।",
      cardLabel: "Class 3 USB टोकन",
      cardSublabel: "ई-टेंडर, MCA व GST",
      description:
        "हम ठेकेदारों, डायरेक्टरों और व्यापारियों के लिए सुरक्षित USB टोकन के साथ Class 3 (Signing + Encryption) डिजिटल सिग्नेचर और तेज़ वीडियो KYC करवाते हैं।",
      benefits: [
        "झारखंड व केंद्र सरकार के ई-टेंडर के लिए Signing + Encryption कॉम्बो DSC",
        "आसान पेपरलेस वीडियो KYC से उसी दिन तैयारी",
        "1, 2 या 3 साल की वैधता और पोर्टल मैपिंग मदद",
      ],
      documents: [
        "पैन कार्ड और आधार कार्ड (OTP के लिए लिंक मोबाइल नंबर)",
        "वीडियो वेरिफिकेशन के लिए ईमेल और मोबाइल नंबर",
        "ऑर्गेनाइजेशन DSC के लिए फर्म/कंपनी का GST या रजिस्ट्रेशन प्रमाण",
      ],
      faqs: [
        {
          question: "झारखंड ई-टेंडर (jharkhandtenders.gov.in) के लिए कौन सा DSC लगता है?",
          answer:
            "सरकारी ई-टेंडर पोर्टल के लिए USB टोकन वाला Class 3 कॉम्बो DSC (Signing और Encryption दोनों) अनिवार्य होता है।",
        },
        {
          question: "पाकुड़ में नया डिजिटल सिग्नेचर कितने समय में बन जाता है?",
          answer:
            "आधार OTP और 2 मिनट की वीडियो KYC पूरी होने पर कार्य दिवस में कुछ ही घंटों में DSC जारी हो जाता है।",
        },
      ],
    },
  },
  {
    slug: "epf-esi-registration",
    title: "EPF & ESI Compliance",
    seoTitle: "EPF & ESIC Registration & Return Filing in Pakur",
    seoDescription:
      "EPFO & ESIC registration, UAN/IP generation, and monthly ECR challan filing in Pakur for contractors, stone units, schools, and firms.",
    shortDescription: "Staff provident fund and health insurance setup and monthly challans.",
    category: "legal",
    featured: false,
    cardLabel: "EPFO & ESIC Filing",
    cardSublabel: "Monthly Challans",
    description:
      "We register your establishment on the Shram Suvidha, EPFO, and ESIC portals, enroll employees, and prepare monthly ECR challans and returns for contractors, schools, and local industries.",
    benefits: [
      "Mandatory compliance for govt/civil tenders and 10+/20+ staff firms",
      "Monthly ECR preparation before the 15th due date to avoid penalties",
      "Employee UAN/IP linking, KYC updates, and exit marking handled cleanly",
    ],
    documents: [
      "Firm PAN, GST / Udyam certificate, and bank cancelled cheque",
      "Electricity bill, rent agreement, and authorized signatory DSC",
      "Staff list with Aadhaar, PAN, bank details, and date of joining",
    ],
    faqs: [
      {
        question: "When are EPF and ESIC registrations mandatory?",
        answer:
          "ESIC generally applies from 10+ employees (drawing up to ₹21,000/month), and EPF applies from 20+ employees—or voluntarily earlier when required by government contractor tenders.",
      },
      {
        question: "What is the monthly due date for EPF and ESIC challans?",
        answer:
          "Both EPF ECR and ESIC monthly contributions are due by the 15th of the following month.",
      },
    ],
    hi: {
      title: "EPF और ESI रजिस्ट्रेशन",
      shortDescription: "कर्मचारियों के लिए PF और ESI रजिस्ट्रेशन व मासिक चालान।",
      cardLabel: "EPFO और ESIC फाइलिंग",
      cardSublabel: "मासिक चालान",
      description:
        "हम आपकी फर्म, स्कूल या कॉन्ट्रैक्टर व्यवसाय को श्रम सुविधा, EPFO और ESIC पोर्टल पर रजिस्टर करते हैं और हर महीने समय पर ECR चालान तैयार करते हैं।",
      benefits: [
        "सरकारी ठेकों व टेंडर के लिए अनिवार्य PF/ESI अनुपालन",
        "15 तारीख से पहले मासिक ECR चालान ताकि पेनाल्टी न लगे",
        "कर्मचारियों की UAN/IP लिंकिंग और KYC अपडेट मदद",
      ],
      documents: [
        "फर्म का पैन, GST/उद्यम सर्टिफिकेट और कैंसल चेक",
        "ऑफिस बिजली बिल, किरायानामा और डिजिटल सिग्नेचर (DSC)",
        "कर्मचारियों का आधार, पैन, बैंक विवरण और जॉइनिंग तारीख",
      ],
      faqs: [
        {
          question: "EPF और ESIC रजिस्ट्रेशन कब अनिवार्य होता है?",
          answer:
            "आमतौर पर 10+ कर्मचारियों पर ESIC और 20+ कर्मचारियों पर EPF अनिवार्य होता है, या सरकारी टेंडर की शर्त पूरी करने के लिए स्वैच्छिक रजिस्ट्रेशन लिया जाता है।",
        },
        {
          question: "हर महीने EPF और ESI चालान जमा करने की आखिरी तारीख क्या है?",
          answer:
            "दोनों का मासिक योगदान अगले महीने की 15 तारीख तक जमा करना होता है।",
        },
      ],
    },
  },
  {
    slug: "tender-filing",
    title: "Government E-Tender",
    seoTitle: "Government E-Tender & GeM Bid Support in Pakur",
    seoDescription:
      "Civil contractor & supplier e-tender bid preparation, BOQ formatting, EMD guidance, and Class 3 DSC mapping in Pakur, Santhal Pargana & WB.",
    shortDescription: "Bid preparation, DSC mapping, and online submission for contractors.",
    category: "tender",
    featured: false,
    cardLabel: "DSC & Bid Support",
    cardSublabel: "e-Procurement Portal",
    description:
      "We help civil contractors and suppliers register on Jharkhand Tenders, Central e-Procurement (CPPP), and GeM portals, verify NIT document checklists, map Class 3 DSCs, and upload technical and BOQ financial bids cleanly.",
    benefits: [
      "Line-by-line NIT document check so bids aren't technically disqualified",
      "Class 3 DSC portal mapping, Java/browser setup, and BOQ Excel validation",
      "EMD, turnover certificates, and balance sheet / ITR file compilation",
    ],
    documents: [
      "Valid Class 3 Combo DSC USB Token",
      "Contractor license, GST certificate, PAN, and EPF/ESIC copies",
      "Last 3–5 years audited balance sheets, ITRs, and work experience letters",
      "NIT / tender reference document and EMD payment details",
    ],
    faqs: [
      {
        question: "Which e-tender portals do you support?",
        answer:
          "We assist with jharkhandtenders.gov.in, wbtenders.gov.in, CPPP (eprocure.gov.in), IREPS/railway tenders, and GeM portal vendor registration and bidding.",
      },
      {
        question: "Do you also help prepare financial turnover statements or CMA data required in tenders?",
        answer:
          "Yes. Because we handle your accounting, balance sheets, GST, and ITRs, we compile the complete technical and financial annexures cleanly before bid closing time.",
      },
    ],
    hi: {
      title: "सरकारी ई-टेंडर मदद",
      shortDescription: "ठेकेदारों के लिए DSC मैपिंग, डॉक्यूमेंट तैयारी और ऑनलाइन बिड।",
      cardLabel: "DSC और बिड मदद",
      cardSublabel: "ई-टेंडर पोर्टल",
      description:
        "हम सिविल ठेकेदारों और सप्लायरों के लिए झारखंड ई-टेंडर, CPPP और GeM पोर्टल पर रजिस्ट्रेशन, DSC मैपिंग, NIT डॉक्यूमेंट चेक और ऑनलाइन बिड अपलोड में मदद करते हैं।",
      benefits: [
        "NIT की हर शर्त के अनुसार डॉक्यूमेंट जांच ताकि तकनीकी रिजेक्शन न हो",
        "Class 3 DSC पोर्टल मैपिंग और BOQ फाइल वैलिडेशन",
        "बैलेंस शीट, ITR, टर्नओवर और अनुभव फाइल का पूरा संकलन",
      ],
      documents: [
        "वैध Class 3 कॉम्बो DSC USB टोकन",
        "कॉन्ट्रैक्टर लाइसेंस, GST, पैन और EPF/ESIC कॉपी",
        "पिछले 3–5 साल की बैलेंस शीट, ITR और कार्य अनुभव पत्र",
        "टेंडर NIT डॉक्यूमेंट और EMD विवरण",
      ],
      faqs: [
        {
          question: "आप किन-किन ई-टेंडर पोर्टल पर मदद करते हैं?",
          answer:
            "हम झारखंड टेंडर (jharkhandtenders.gov.in), बंगाल टेंडर (wbtenders.gov.in), CPPP और GeM पोर्टल पर रजिस्ट्रेशन व बिड फाइलिंग में मदद करते हैं।",
        },
        {
          question: "क्या आप टेंडर में लगने वाली बैलेंस शीट और टर्नओवर फाइल भी तैयार करते हैं?",
          answer:
            "हाँ। अकाउंटिंग, बैलेंस शीट और ITR के साथ हम टेंडर की पूरी तकनीकी और वित्तीय फाइल समय से पहले तैयार करते हैं।",
        },
      ],
    },
  },
  ...additionalServices,
];
