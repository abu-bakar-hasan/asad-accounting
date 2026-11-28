import type { Service } from "../types/service";

export const services: Service[] = [
  {
    slug: "gst-registration",
    title: "GST Registration",
    shortDescription: "Get your GST number fast without portal errors or delays.",
    category: "taxation",
    featured: true,
    cardLabel: "GST Portal Filing",
    cardSublabel: "Papers & ARN Check",
    description:
      "We check your papers, pick the right HSN/SAC codes, and file your GST application on the portal.",
    benefits: [
      "Papers checked upfront so your form isn't rejected",
      "Right HSN / SAC codes to avoid future tax notices",
      "ARN tracking until your GST certificate arrives",
    ],
    documents: [
      "PAN & Aadhaar of owner or partners",
      "Shop electricity bill or tax receipt",
      "Rent agreement and owner NOC",
      "Bank passbook or cancelled cheque",
    ],
    faqs: [
      {
        question: "Who needs a GST registration?",
        answer:
          "Businesses selling goods over ₹40 Lakhs a year (₹20 Lakhs for services), or selling outside Jharkhand or online.",
      },
      {
        question: "How long does it take to get a GST number?",
        answer:
          "Usually 3 to 7 working days once verified papers are submitted without portal queries.",
      },
    ],
    hi: {
      title: "GST रजिस्ट्रेशन",
      shortDescription: "बिना किसी गलती के तेज़ी से नया GST नंबर पाएं।",
      cardLabel: "GST पोर्टल फाइलिंग",
      cardSublabel: "कागज़ और ARN ट्रैकिंग",
      description:
        "हम आपके कागज़ जांचते हैं, सही HSN/SAC कोड चुनते हैं और GST पोर्टल पर आवेदन जमा करते हैं।",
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
            "सही कागज़ जमा होने के बाद आमतौर पर 3 से 7 कार्य दिवस लगते हैं।",
        },
      ],
    },
  },
  {
    slug: "gst-return-filing",
    title: "GST Return Filing",
    shortDescription: "On-time monthly and quarterly GST returns with full credit match.",
    category: "taxation",
    featured: true,
    cardLabel: "GSTR-1 & GSTR-3B",
    cardSublabel: "Monthly & Quarterly",
    description:
      "We match your purchase bills with GSTR-2B so you claim every rupee of tax credit and avoid late fees.",
    benefits: [
      "Purchase bills matched with GSTR-2B before filing",
      "Filed before the 11th (GSTR-1) and 20th (GSTR-3B)",
      "Reminders and annual return (GSTR-9) included",
    ],
    documents: [
      "Sales bills for the month or quarter",
      "Purchase and expense bills",
      "Bank statement for matching",
    ],
    hi: {
      title: "GST रिटर्न फाइलिंग",
      shortDescription: "समय पर मासिक और तिमाही GST रिटर्न और पूरा ITC मिलान।",
      cardLabel: "GSTR-1 और GSTR-3B",
      cardSublabel: "मासिक व तिमाही",
      description:
        "हम आपके खरीद बिलों को GSTR-2B से मिलाते हैं ताकि आपको पूरा टैक्स क्रेडिट मिले और लेट फीस न लगे।",
      benefits: [
        "फाइलिंग से पहले खरीद बिल और GSTR-2B का पूरा मिलान",
        "11 तारीख (GSTR-1) और 20 तारीख (GSTR-3B) से पहले रिटर्न",
        "समय पर रिमाइंडर और सालाना रिटर्न (GSTR-9) की तैयारी",
      ],
      documents: [
        "महीने या तिमाही के बिक्री बिल",
        "खरीद और खर्च के बिल",
        "मिलान के लिए बैंक स्टेटमेंट",
      ],
    },
  },
  {
    slug: "itr-filing",
    title: "Income Tax Return (ITR)",
    shortDescription: "Clean tax filing for salaried staff, shop owners, and firms.",
    category: "taxation",
    featured: true,
    cardLabel: "ITR-1 to ITR-6",
    cardSublabel: "26AS & AIS Check",
    description:
      "We check your Form 26AS and AIS, claim valid tax savings, and file ITR-1 through ITR-6 accurately.",
    benefits: [
      "Form 26AS, AIS, and TIS checked to prevent mismatch notices",
      "Valid deductions claimed for maximum legal tax saving",
      "Quick e-verification and refund status tracking",
    ],
    documents: [
      "PAN Card & Aadhaar Card",
      "Form 16 or salary slips (for job holders)",
      "Statements of all bank accounts for the year",
      "LIC, PPF, or health insurance receipts",
    ],
    hi: {
      title: "इनकम टैक्स रिटर्न (ITR)",
      shortDescription: "नौकरीपेशा, दुकानदार और बिज़नेस के लिए सही ITR फाइलिंग।",
      cardLabel: "ITR-1 से ITR-6",
      cardSublabel: "26AS और AIS जांच",
      description:
        "हम आपका Form 26AS और AIS चेक करते हैं, सही टैक्स छूट जोड़ते हैं और ITR-1 से ITR-6 तक रिटर्न फाइल करते हैं।",
      benefits: [
        "टैक्स नोटिस से बचने के लिए 26AS, AIS और TIS का मिलान",
        "कानूनी नियमों के तहत पूरा टैक्स बचत लाभ",
        "तेज़ ई-वेरिफिकेशन और रिफंड स्टेटस की जानकारी",
      ],
      documents: [
        "पैन कार्ड और आधार कार्ड",
        "Form 16 या सैलरी स्लिप (नौकरीपेशा के लिए)",
        "पूरे साल के सभी बैंक खातों का स्टेटमेंट",
        "LIC, PPF या हेल्थ इंश्योरेंस की रसीद",
      ],
    },
  },
  {
    slug: "accounting-bookkeeping",
    title: "Accounting & Bookkeeping",
    shortDescription: "Clear daily books, Tally entries, and bank matching for your shop or firm.",
    category: "accounting",
    featured: true,
    cardLabel: "Ledgers & Tally BRS",
    cardSublabel: "Audit-Ready Books",
    description:
      "We keep your sales, expenses, and bank entries up to date so you know your real profit every month.",
    benefits: [
      "Clean Tally entries and bank statement matching (BRS)",
      "Simple monthly reports showing profit and expenses",
      "Books kept ready for year-end audit and tax filing",
    ],
    documents: [
      "Bank statements and passbooks",
      "Cash expense slips and bills",
      "Sales and purchase records",
    ],
    hi: {
      title: "अकाउंटिंग और बही-खाता",
      shortDescription: "आपकी दुकान या फर्म का साफ़ हिसाब, टैली एंट्री और बैंक मिलान।",
      cardLabel: "लेजर और टैली BRS",
      cardSublabel: "ऑडिट के लिए तैयार",
      description:
        "हम आपकी बिक्री, खर्च और बैंक खाते का हिसाब अपडेट रखते हैं ताकि आपको हर महीने सही मुनाफ़ा दिखे।",
      benefits: [
        "सही टैली एंट्री और बैंक स्टेटमेंट मिलान (BRS)",
        "मुनाफ़ा और खर्च समझने के लिए आसान मासिक रिपोर्ट",
        "साल के अंत में ऑडिट और टैक्स फाइलिंग के लिए तैयार खाते",
      ],
      documents: [
        "बैंक स्टेटमेंट और पासबुक",
        "नकद खर्च की पर्चियां और बिल",
        "बिक्री और खरीद का रिकॉर्ड",
      ],
    },
  },
  {
    slug: "balance-sheet-finalization",
    title: "Balance Sheet & CMA Reports",
    shortDescription: "Final accounts and bank loan CMA reports prepared by a CMA Finalist.",
    category: "accounting",
    featured: false,
    cardLabel: "P&L & Bank CMA",
    cardSublabel: "Loan Ready Reports",
    description:
      "We prepare Profit & Loss statements, balance sheets, and CMA project reports accepted by banks for CC limits and business loans.",
    benefits: [
      "Prepared by a CMA Finalist with clear financial ratios",
      "Ready for public and private bank CC limits and loans",
      "3-to-5-year projections tailored to your business",
    ],
    hi: {
      title: "बैलेंस शीट और CMA रिपोर्ट",
      shortDescription: "CMA फाइनलिस्ट द्वारा तैयार बैलेंस शीट और बैंक लोन CMA रिपोर्ट।",
      cardLabel: "P&L और बैंक CMA",
      cardSublabel: "लोन के लिए रिपोर्ट",
      description:
        "हम प्रॉफिट एंड लॉस, बैलेंस शीट और CMA प्रोजेक्ट रिपोर्ट बनाते हैं जो बैंक CC लिमिट और बिज़नेस लोन में मान्य होती हैं।",
      benefits: [
        "CMA फाइनलिस्ट द्वारा सटीक रेशियो और हिसाब के साथ तैयार",
        "सरकारी व प्राइवेट बैंकों के लोन और CC लिमिट के लिए उपयोगी",
        "आपके बिज़नेस के अनुसार अगले 3 से 5 साल का अनुमानित प्लान",
      ],
    },
  },
  {
    slug: "company-incorporation",
    title: "Company & LLP Registration",
    shortDescription: "Set up a Private Limited, OPC, or LLP company on the MCA portal.",
    category: "registration",
    featured: true,
    cardLabel: "Pvt Ltd, OPC & LLP",
    cardSublabel: "MCA SPICe+ Setup",
    description:
      "We handle name approval, DSC, DIN, MOA & AOA drafting, and your official registration certificate.",
    benefits: [
      "Protects personal assets with limited liability status",
      "Includes PAN, TAN, EPFO, ESIC, and bank setup via SPICe+",
      "Clear advice on share structure and director roles",
    ],
    documents: [
      "PAN and ID proof of all directors",
      "Voter ID, Passport, or Driving License",
      "Office electricity bill, rent deed, and owner NOC",
    ],
    hi: {
      title: "कंपनी और LLP रजिस्ट्रेशन",
      shortDescription: "MCA पोर्टल पर प्राइवेट लिमिटेड, OPC या LLP कंपनी शुरू करें।",
      cardLabel: "Pvt Ltd, OPC और LLP",
      cardSublabel: "MCA SPICe+ सेटअप",
      description:
        "नाम की मंज़ूरी, DSC, DIN, MOA/AOA ड्राफ्टिंग से लेकर रजिस्ट्रेशन सर्टिफिकेट तक पूरा काम हम संभालते हैं।",
      benefits: [
        "लिमिटेड लायबिलिटी के साथ बिज़नेस को कानूनी सुरक्षा",
        "SPICe+ के ज़रिए PAN, TAN, PF, ESI और बैंक खाता सेटअप",
        "शेयर और डायरेक्टर की भूमिका पर साफ़ मार्गदर्शन",
      ],
      documents: [
        "सभी डायरेक्टर का पैन और पहचान पत्र",
        "वोटर आईडी, पासपोर्ट या ड्राइविंग लाइसेंस",
        "ऑफिस का बिजली बिल, किरायानामा और NOC",
      ],
    },
  },
  {
    slug: "msme-registration",
    title: "MSME / Udyam Registration",
    shortDescription: "Official Udyam certificate for small businesses and local traders.",
    category: "licenses",
    featured: false,
    cardLabel: "Udyam Certificate",
    cardSublabel: "Govt MSME Benefits",
    description:
      "Quick registration on the Udyam portal so you qualify for lower-interest loans and government subsidies.",
    benefits: [
      "Helps you apply for priority bank loans and lower rates",
      "Legal protection if buyers delay your payments",
      "Subsidy support on trademark and ISO fees",
    ],
    hi: {
      title: "MSME / उद्यम रजिस्ट्रेशन",
      shortDescription: "छोटे व्यापारियों और दुकानदारों के लिए सरकारी उद्यम सर्टिफिकेट।",
      cardLabel: "उद्यम सर्टिफिकेट",
      cardSublabel: "MSME सरकारी लाभ",
      description:
        "उद्यम पोर्टल पर तेज़ रजिस्ट्रेशन, जिससे आपको कम ब्याज वाले लोन और सरकारी सब्सिडी का लाभ मिल सके।",
      benefits: [
        "कम ब्याज दर और आसान बैंक लोन में मदद",
        "बकाया भुगतान में देरी से कानूनी सुरक्षा",
        "ट्रेडमार्क और ISO फीस पर सरकारी छूट की पात्रता",
      ],
    },
  },
  {
    slug: "fssai-license",
    title: "FSSAI Food License",
    shortDescription: "Food safety registration for restaurants, grocery shops, and food units.",
    category: "licenses",
    featured: false,
    cardLabel: "Basic & State License",
    cardSublabel: "Food Safety Filing",
    description:
      "We file your FSSAI Basic Registration or State License application with the required shop layout and food safety forms.",
    hi: {
      title: "FSSAI फ़ूड लाइसेंस",
      shortDescription: "होटल, किराना दुकान और फ़ूड बिज़नेस के लिए ज़रूरी फ़ूड लाइसेंस।",
      cardLabel: "बेसिक व स्टेट लाइसेंस",
      cardSublabel: "फ़ूड सेफ्टी फाइलिंग",
      description:
        "हम ज़रूरी दुकान विवरण और फ़ूड सेफ्टी फॉर्म के साथ आपका FSSAI बेसिक या स्टेट लाइसेंस आवेदन जमा करते हैं।",
    },
  },
  {
    slug: "trademark-registration",
    title: "Trademark Registration",
    shortDescription: "Protect your shop name, logo, and brand identity across India.",
    category: "licenses",
    featured: false,
    cardLabel: "IP India Registry",
    cardSublabel: "Name & Logo Search",
    description:
      "We check if your name is available, file your application with IP India, and help answer registry notices.",
    hi: {
      title: "ट्रेडमार्क रजिस्ट्रेशन",
      shortDescription: "पूरे भारत में अपने बिज़नेस के नाम और लोगो को कानूनी सुरक्षा दें।",
      cardLabel: "IP इंडिया रजिस्ट्री",
      cardSublabel: "नाम व लोगो सुरक्षा",
      description:
        "हम नाम की उपलब्धता जांचते हैं, IP इंडिया पोर्टल पर आवेदन करते हैं और नोटिस का जवाब देने में मदद करते हैं।",
    },
  },
  {
    slug: "epf-esi-registration",
    title: "EPF & ESI Compliance",
    shortDescription: "Staff provident fund and health insurance setup and monthly challans.",
    category: "legal",
    featured: false,
    cardLabel: "EPFO & ESIC Filing",
    cardSublabel: "Monthly Challans",
    description:
      "We register your firm on EPFO and ESIC portals and generate monthly challans and returns for your staff.",
    hi: {
      title: "EPF और ESI रजिस्ट्रेशन",
      shortDescription: "कर्मचारियों के लिए PF और ESI रजिस्ट्रेशन व मासिक चालान।",
      cardLabel: "EPFO और ESIC फाइलिंग",
      cardSublabel: "मासिक चालान",
      description:
        "हम आपकी फर्म को EPFO और ESIC पोर्टल पर रजिस्टर करते हैं और हर महीने कर्मचारियों के रिटर्न तैयार करते हैं।",
    },
  },
  {
    slug: "tender-filing",
    title: "Government E-Tender",
    shortDescription: "Bid preparation, DSC mapping, and online submission for contractors.",
    category: "tender",
    featured: false,
    cardLabel: "DSC & Bid Support",
    cardSublabel: "e-Procurement Portal",
    description:
      "We help civil contractors and suppliers set up Digital Signatures, prepare technical and financial bids, and upload documents cleanly.",
    hi: {
      title: "सरकारी ई-टेंडर मदद",
      shortDescription: "ठेकेदारों के लिए DSC मैपिंग, डॉक्यूमेंट तैयारी और ऑनलाइन बिड।",
      cardLabel: "DSC और बिड मदद",
      cardSublabel: "ई-टेंडर पोर्टल",
      description:
        "हम ठेकेदारों और सप्लायरों के लिए डिजिटल सिग्नेचर सेटअप, टेक्निकल व फाइनेंशियल बिड और ऑनलाइन अपलोड में मदद करते हैं।",
    },
  },
];
