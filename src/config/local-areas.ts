export type RegionGroupId = "pakur-block" | "jharkhand-hub" | "bengal-border";

export interface LocalArea {
  slug: string;
  name: string;
  hiName: string;
  district: string;
  hiDistrict: string;
  state: string;
  hiState: string;
  gstStateCode: "20" | "19";
  pinCodes: string[];
  regionGroup: RegionGroupId;
  distanceFromPakur: string;
  hiDistanceFromPakur: string;
  travelRoute: string;
  hiTravelRoute: string;
  seoTitle: string;
  seoDescription: string;
  summary: string;
  hiSummary: string;
  localEconomy: string;
  hiLocalEconomy: string;
  complianceFocus: string[];
  hiComplianceFocus: string[];
  recommendedServices: string[];
  nearbySlugs: string[];
  faqs: {
    question: string;
    hiQuestion: string;
    answer: string;
    hiAnswer: string;
  }[];
}

export const regionGroups: {
  id: RegionGroupId;
  title: string;
  hiTitle: string;
  description: string;
  hiDescription: string;
}[] = [
  {
    id: "pakur-block",
    title: "Pakur District Blocks",
    hiTitle: "पाकुड़ जिले के प्रमुख प्रखंड",
    description:
      "Same-day office access at Mahatma Gandhi Bus Stand, Pakur plus quick WhatsApp filing for shops, traders, and rural contractors across every block in Pakur district.",
    hiDescription:
      "पाकुड़ जिले के सभी प्रखंडों के दुकानदारों, व्यापारियों और ठेकेदारों के लिए महात्मा गांधी बस स्टैंड ऑफिस या WhatsApp के ज़रिए तेज़ सेवा।",
  },
  {
    id: "jharkhand-hub",
    title: "Neighbouring Santhal Pargana Cities (Jharkhand)",
    hiTitle: "संथाल परगना के आसपास के शहर (झारखंड)",
    description:
      "GST, Income Tax, Tally accounting, CMA bank loan project reports, and e-tender support for businesses across Jharkhand GST jurisdiction (State Code 20).",
    hiDescription:
      "झारखंड GST क्षेत्र (स्टेट कोड 20) के व्यापारियों और ठेकेदारों के लिए GST, ITR, टैली अकाउंटिंग, CMA लोन रिपोर्ट और ई-टेंडर मदद।",
  },
  {
    id: "bengal-border",
    title: "West Bengal Border Trade Corridor",
    hiTitle: "पश्चिम बंगाल सीमावर्ती व्यापार क्षेत्र",
    description:
      "Cross-border GST/IGST reconciliation, e-way bill guidance, ITR, and registration support for merchants trading between Jharkhand (20) and West Bengal (19).",
    hiDescription:
      "झारखंड (कोड 20) और पश्चिम बंगाल (कोड 19) के बीच व्यापार करने वाले व्यवसायियों के लिए IGST, ई-वे बिल, ITR और लाइसेंस सेवाएं।",
  },
];

export const localAreas: LocalArea[] = [
  {
    slug: "maheshpur",
    name: "Maheshpur",
    hiName: "महेशपुर",
    district: "Pakur",
    hiDistrict: "पाकुड़",
    state: "Jharkhand",
    hiState: "झारखंड",
    gstStateCode: "20",
    pinCodes: ["816106"],
    regionGroup: "pakur-block",
    distanceFromPakur: "Approx. 28 km southwest of Pakur",
    hiDistanceFromPakur: "पाकुड़ से लगभग 28 किमी दक्षिण-पश्चिम",
    travelRoute: "Pakur–Maheshpur State Highway (direct bus & road link to Bus Stand, Pakur)",
    hiTravelRoute: "पाकुड़–महेशपुर रोड (बस स्टैंड पाकुड़ से सीधी बस सुविधा)",
    seoTitle: "GST, ITR & Accounting Services in Maheshpur, Pakur",
    seoDescription:
      "GST registration, monthly returns, ITR filing, MSME Udyam, and NGO/tender help for businesses in Maheshpur (816106), Pakur via Bus Stand office or WhatsApp.",
    summary:
      "ASAD Accounting & Tax Solution supports shopkeepers, agro-traders, contractors, and societies in Maheshpur (PIN 816106) with GST registration, GSTR-1/3B returns, ITR filing, and Udyam certificates—handled via WhatsApp or in person at our Mahatma Gandhi Bus Stand office in Pakur.",
    hiSummary:
      "असद अकाउंटिंग एंड टैक्स सॉल्यूशन महेशपुर (पिन 816106) के दुकानदारों, कृषि व्यापारियों, ठेकेदारों और संस्थाओं को GST, ITR, उद्यम और टेंडर सेवाएं WhatsApp और पाकुड़ बस स्टैंड ऑफिस दोनों से देता है।",
    localEconomy:
      "Maheshpur's economy centers on paddy and agro-produce trading, hardware and retail shops, brick kilns, rural civil contracting, and active community trusts.",
    hiLocalEconomy:
      "महेशपुर में मुख्य रूप से धान-कृषि व्यापार, हार्डवेयर व खुदरा दुकानें, ईंट भट्ठे, ग्रामीण ठेकेदारी और सामाजिक ट्रस्ट सक्रिय हैं।",
    complianceFocus: [
      "New GST registration & monthly/QRMP return filing for Maheshpur traders",
      "Income Tax Return (ITR-3/ITR-4) and bank loan CMA reports for Mudra/CC limits",
      "MSME Udyam, FSSAI food licensing, and Jharkhand e-tender DSC support",
      "NGO / Trust deed drafting, NITI Aayog Darpan, and 12A/80G registration",
    ],
    hiComplianceFocus: [
      "महेशपुर के व्यापारियों के लिए नया GST रजिस्ट्रेशन और मासिक/तिमाही रिटर्न",
      "मुद्रा और CC लोन के लिए ITR और CMA प्रोजेक्ट रिपोर्ट",
      "MSME उद्यम, FSSAI फ़ूड लाइसेंस और ई-टेंडर के लिए Class 3 DSC",
      "NGO / ट्रस्ट रजिस्ट्रेशन, नीति आयोग दर्पण और 12A/80G सेटअप",
    ],
    recommendedServices: [
      "gst-registration",
      "itr-filing",
      "balance-sheet-finalization",
      "ngo-trust-registration",
    ],
    nearbySlugs: ["pakuria", "hiranpur", "amrapara", "rampurhat"],
    faqs: [
      {
        question: "Do Maheshpur shop owners need to visit Pakur for monthly GST returns?",
        hiQuestion: "क्या महेशपुर के दुकानदारों को हर महीने GST रिटर्न के लिए पाकुड़ आना पड़ता है?",
        answer:
          "No. You can send clear photos or PDFs of your sales and purchase bills on WhatsApp (+91 8797124734). We reconcile GSTR-2B, share your tax summary for approval, and send the filed ARN receipt on WhatsApp.",
        hiAnswer:
          "नहीं। आप बिक्री और खरीद बिल की फोटो या PDF WhatsApp (+91 8797124734) पर भेज सकते हैं। हम GSTR-2B मिलान करके आपकी मंज़ूरी के बाद रिटर्न फाइल कर रसीद भेज देते हैं।",
      },
      {
        question: "Can Maheshpur contractors get Class 3 DSC and tender bid assistance?",
        hiQuestion: "क्या महेशपुर के ठेकेदारों के लिए DSC और ई-टेंडर मदद उपलब्ध है?",
        answer:
          "Yes. We issue Class 3 Combo DSC USB tokens with quick video KYC and help compile technical and financial bids for Jharkhand rural and road department tenders.",
        hiAnswer:
          "हाँ। हम वीडियो KYC के साथ Class 3 कॉम्बो DSC टोकन जारी करते हैं और झारखंड ई-टेंडर की पूरी बिड फाइल तैयार करते हैं।",
      },
      {
        question: "How far is your primary office from Maheshpur?",
        hiQuestion: "महेशपुर से आपका पाकुड़ ऑफिस कितनी दूर है?",
        answer:
          "Our primary office at Shop No. 14, Mahatma Gandhi Bus Stand, Pakur is right where direct Maheshpur–Pakur buses arrive—making in-person document review effortless whenever you visit town.",
        hiAnswer:
          "हमारा मुख्य ऑफिस दुकान नं. 14, महात्मा गांधी बस स्टैंड, पाकुड़ में ही स्थित है, जहाँ महेशपुर से आने वाली सभी सीधी बसें रुकती हैं।",
      },
    ],
  },
  {
    slug: "hiranpur",
    name: "Hiranpur",
    hiName: "हिरणपुर",
    district: "Pakur",
    hiDistrict: "पाकुड़",
    state: "Jharkhand",
    hiState: "झारखंड",
    gstStateCode: "20",
    pinCodes: ["816104"],
    regionGroup: "pakur-block",
    distanceFromPakur: "Approx. 16 km west of Pakur",
    hiDistanceFromPakur: "पाकुड़ से लगभग 16 किमी पश्चिम",
    travelRoute: "NH-133A / Pakur–Godda Highway (25–30 minutes from Bus Stand, Pakur)",
    hiTravelRoute: "NH-133A / पाकुड़–गोड्डा मुख्य मार्ग (बस स्टैंड से 25–30 मिनट)",
    seoTitle: "GST, Accounting & Tax Consultant in Hiranpur, Pakur",
    seoDescription:
      "Tally bookkeeping, GST & e-way bill compliance, ITR filing, EPF/ESI & CMA bank loan reports for Hiranpur (816104) stone, transport & market businesses.",
    summary:
      "Just 16 km from our Pakur Bus Stand office along NH-133A, ASAD Accounting & Tax Solution serves Hiranpur's wholesale haat traders, stone-crusher units, transport operators, and retail shops with Tally bookkeeping, GST returns, ITR, and EPF/ESI compliance.",
    hiSummary:
      "NH-133A पर पाकुड़ बस स्टैंड से मात्र 16 किमी दूर हिरणपुर के हाट-बाज़ार व्यापारियों, स्टोन क्रशर, ट्रांसपोर्टरों और दुकानदारों के लिए टैली अकाउंटिंग, GST, ITR और PF/ESI सेवाएं।",
    localEconomy:
      "Hiranpur is a major regional haat market and lies on the busy Pakur–Godda stone-mining and highway logistics corridor, creating strong demand for e-way bill reconciliation, transport accounting, and bank CC-limit CMA reports.",
    hiLocalEconomy:
      "हिरणपुर अपने बड़े क्षेत्रीय बाज़ार और पाकुड़–गोड्डा क्रशर व ट्रांसपोर्ट कॉरिडोर के लिए जाना जाता है, जहाँ ई-वे बिल, टैली लेजर और बैंक CC लिमिट CMA रिपोर्ट की लगातार ज़रूरत रहती है।",
    complianceFocus: [
      "Daily Tally entries, transport & crusher ledger matching, and BRS",
      "Monthly GSTR-1 / GSTR-3B filing and e-way bill turnover reconciliation",
      "CMA project reports for tipper, machinery, and working-capital bank loans",
      "EPF & ESIC challans, FSSAI licenses, and ITR filing for fleet owners",
    ],
    hiComplianceFocus: [
      "रोज़ की टैली एंट्री, ट्रांसपोर्ट व क्रशर लेजर और बैंक मिलान (BRS)",
      "मासिक GSTR-1 / GSTR-3B और ई-वे बिल टर्नओवर मिलान",
      "वाहन, मशीनरी और CC लिमिट लोन के लिए CMA प्रोजेक्ट रिपोर्ट",
      "कर्मचारियों के EPF/ESIC चालान, FSSAI और ITR फाइलिंग",
    ],
    recommendedServices: [
      "accounting-bookkeeping",
      "gst-return-filing",
      "balance-sheet-finalization",
      "epf-esi-registration",
    ],
    nearbySlugs: ["littipara", "maheshpur", "amrapara", "barharwa"],
    faqs: [
      {
        question: "Do you handle Tally bookkeeping and GST matching for Hiranpur transport and crusher firms?",
        hiQuestion: "क्या आप हिरणपुर के ट्रांसपोर्ट और क्रशर व्यवसाय का टैली और GST काम देखते हैं?",
        answer:
          "Yes. We maintain party-wise ledgers, diesel and maintenance expense tracking, e-way bill vs GSTR-1 checks, and bank reconciliation so year-end audits stay smooth.",
        hiAnswer:
          "हाँ। हम पार्टी लेजर, खर्च, ई-वे बिल बनाम GSTR-1 मिलान और बैंक BRS व्यवस्थित रखते हैं ताकि ऑडिट में कोई परेशानी न हो।",
      },
      {
        question: "Can I get a CMA project report for a truck or machinery loan in Hiranpur?",
        hiQuestion: "क्या हिरणपुर में ट्रक या मशीनरी लोन के लिए CMA रिपोर्ट बनवा सकते हैं?",
        answer:
          "Yes. Md Asad Ansari (CMA Finalist) prepares bank-ready CMA data and 3–5 year cash-flow projections accepted by SBI, Bank of India, JRGB, and private financiers.",
        hiAnswer:
          "हाँ। मो. असद अंसारी (CMA फाइनलिस्ट) बैंकों के मानकों के अनुसार पूरी CMA और 3–5 साल की प्रोजेक्ट रिपोर्ट तैयार करते हैं।",
      },
      {
        question: "How quickly can documents be checked from Hiranpur?",
        hiQuestion: "हिरणपुर से कागज़ जांचने और फाइलिंग में कितना समय लगता है?",
        answer:
          "Since Hiranpur is only 25–30 minutes from Bus Stand Pakur, you can drop by the same day or send scans via WhatsApp for immediate review.",
        hiAnswer:
          "हिरणपुर पाकुड़ बस स्टैंड से मात्र 25–30 मिनट की दूरी पर है; आप सीधे ऑफिस आ सकते हैं या WhatsApp पर कागज़ भेजकर तुरंत जांच करवा सकते हैं।",
      },
    ],
  },
  {
    slug: "littipara",
    name: "Littipara",
    hiName: "लिट्टीपाड़ा",
    district: "Pakur",
    hiDistrict: "पाकुड़",
    state: "Jharkhand",
    hiState: "झारखंड",
    gstStateCode: "20",
    pinCodes: ["816104", "816102"],
    regionGroup: "pakur-block",
    distanceFromPakur: "Approx. 25 km northwest of Pakur",
    hiDistanceFromPakur: "पाकुड़ से लगभग 25 किमी उत्तर-पश्चिम",
    travelRoute: "NH-133A via Hiranpur–Littipara–Godda highway",
    hiTravelRoute: "NH-133A हिरणपुर–लिट्टीपाड़ा–गोड्डा मार्ग",
    seoTitle: "Tax, NGO 12A/80G & Tender Services in Littipara, Pakur",
    seoDescription:
      "ITR filing, NGO/Trust & 12A/80G registration, MSME Udyam, GST returns & Jharkhand e-tender DSC support in Littipara, Pakur.",
    summary:
      "Serving Littipara traders, civil contractors, salaried teachers/staff, and non-profit societies along the NH-133A corridor with accurate ITR filing, GST compliance, NGO/Darpan setup, and e-tender DSC support.",
    hiSummary:
      "लिट्टीपाड़ा के व्यापारियों, सरकारी कर्मचारियों, ठेकेदारों और सामाजिक संस्थाओं के लिए ITR फाइलिंग, GST रिटर्न, NGO/दर्पण रजिस्ट्रेशन और ई-टेंडर DSC सेवाएं।",
    localEconomy:
      "Littipara connects Pakur with Godda along NH-133A and features government employees, agro and forest-produce traders, rural infrastructure contractors, and welfare organizations.",
    hiLocalEconomy:
      "लिट्टीपाड़ा NH-133A पर पाकुड़ और गोड्डा को जोड़ता है, जहाँ सरकारी कर्मचारी, कृषि व वनोपज व्यापारी, सड़क ठेकेदार और समाजसेवी संस्थाएं सक्रिय हैं।",
    complianceFocus: [
      "Salaried ITR filing with Form 16, 26AS & AIS deduction optimization",
      "Trust / Society registration, NITI Aayog NGO Darpan, 12A & 80G filings",
      "Class 3 Digital Signature (DSC) & rural civil e-tender documentation",
      "MSME Udyam, FSSAI basic registration & GST compliance",
    ],
    hiComplianceFocus: [
      "नौकरीपेशा लोगों के लिए Form 16, 26AS व AIS मिलान के साथ ITR फाइलिंग",
      "ट्रस्ट/सोसाइटी रजिस्ट्रेशन, नीति आयोग दर्पण, 12A और 80G सेटअप",
      "ग्रामीण सिविल ठेकेदारों के लिए Class 3 DSC और ई-टेंडर मदद",
      "MSME उद्यम, FSSAI और GST रिटर्न सेवाएं",
    ],
    recommendedServices: [
      "itr-filing",
      "ngo-trust-registration",
      "tender-filing",
      "msme-registration",
    ],
    nearbySlugs: ["hiranpur", "amrapara", "godda", "barharwa"],
    faqs: [
      {
        question: "Do you file ITRs for government school teachers and block staff in Littipara?",
        hiQuestion: "क्या आप लिट्टीपाड़ा के सरकारी शिक्षकों और ब्लॉक कर्मचारियों का ITR भरते हैं?",
        answer:
          "Yes. Just share your Form 16, PAN, Aadhaar, and bank/LIC/PPF details via WhatsApp, and we verify 26AS/AIS and complete e-verification cleanly.",
        hiAnswer:
          "हाँ। आप WhatsApp पर अपना Form 16, पैन, आधार और निवेश विवरण भेजें—हम 26AS/AIS जांचकर पूरा ITR और ई-वेरिफिकेशन कर देते हैं।",
      },
      {
        question: "Can social organizations in Littipara apply for NGO Darpan and 12A/80G through you?",
        hiQuestion: "क्या लिट्टीपाड़ा की सामाजिक संस्थाएं दर्पण ID और 12A/80G के लिए आवेदन कर सकती हैं?",
        answer:
          "Yes. We handle Trust/Society deed checks, NITI Aayog NGO Darpan registration, MCA CSR-1, and Income Tax Form 10A/10AB for 12A and 80G approval.",
        hiAnswer:
          "हाँ। हम ट्रस्ट/सोसाइटी दस्तावेज़ जांच, नीति आयोग NGO दर्पण, CSR-1 और 12A/80G के लिए फॉर्म 10A/10AB फाइलिंग पूरी करते हैं।",
      },
      {
        question: "Do you also support Littipara contractors on jharkhandtenders.gov.in?",
        hiQuestion: "क्या आप लिट्टीपाड़ा के ठेकेदारों को झारखंड ई-टेंडर पोर्टल पर मदद करते हैं?",
        answer:
          "Yes, from Class 3 DSC token issuance and portal registration to NIT checklist verification and BOQ financial bid upload.",
        hiAnswer:
          "हाँ, Class 3 DSC टोकन बनवाने से लेकर पोर्टल रजिस्ट्रेशन, NIT जांच और BOQ बिड अपलोड तक पूरी मदद मिलती है।",
      },
    ],
  },
  {
    slug: "amrapara",
    name: "Amrapara",
    hiName: "अमड़ापाड़ा",
    district: "Pakur",
    hiDistrict: "पाकुड़",
    state: "Jharkhand",
    hiState: "झारखंड",
    gstStateCode: "20",
    pinCodes: ["814111"],
    regionGroup: "pakur-block",
    distanceFromPakur: "Approx. 38 km southwest of Pakur",
    hiDistanceFromPakur: "पाकुड़ से लगभग 38 किमी दक्षिण-पश्चिम",
    travelRoute: "Pakur–Amrapara–Dumka State Highway corridor",
    hiTravelRoute: "पाकुड़–अमड़ापाड़ा–दुमका राज्य मार्ग",
    seoTitle: "Accounting, EPF/ESI & Tax Services in Amrapara, Pakur",
    seoDescription:
      "GST returns, Tally accounting, EPF & ESIC challans, CMA loan reports, and e-tender compliance for contractors and firms in Amrapara (814111).",
    summary:
      "Supporting Amrapara (PIN 814111) transport contractors, mining/earthmoving service providers, and local businesses with GST return filing, Tally bookkeeping, EPF/ESIC monthly challans, and CMA bank loan project reports.",
    hiSummary:
      "अमड़ापाड़ा (पिन 814111) के ट्रांसपोर्ट ठेकेदारों, खनन/मशीनरी सप्लायरों और व्यापारियों के लिए GST रिटर्न, टैली अकाउंटिंग, EPF/ESIC चालान और CMA प्रोजेक्ट रिपोर्ट।",
    localEconomy:
      "Located on the Pakur–Dumka highway near active coal and stone logistics routes, Amrapara businesses frequently require contractor labour compliance (EPF/ESI), GST invoicing, equipment-finance CMA reports, and tax-audit schedules.",
    hiLocalEconomy:
      "पाकुड़–दुमका मार्ग पर खनन और ट्रांसपोर्ट गतिविधियों के केंद्र अमड़ापाड़ा में ठेकेदारों के लिए EPF/ESI अनुपालन, GST बिलिंग, मशीनरी लोन CMA रिपोर्ट और ऑडिट तैयारी की विशेष ज़रूरत रहती है।",
    complianceFocus: [
      "EPFO & ESIC establishment registration and monthly ECR challans",
      "Contractor GST compliance, TDS matching (26AS), and audit file schedules",
      "CMA reports for commercial vehicle, earthmoving & CC-limit financing",
      "Partnership deed drafting and Class 3 DSC / GeM bid support",
    ],
    hiComplianceFocus: [
      "EPFO और ESIC रजिस्ट्रेशन व हर महीने की 15 तारीख से पहले ECR चालान",
      "ठेकेदारों के लिए GST, TDS (26AS) मिलान और ऑडिट शेड्यूल तैयारी",
      "गाड़ी, मशीनरी और CC लिमिट लोन के लिए CMA रिपोर्ट",
      "पार्टनरशिप डीड, Class 3 DSC और GeM / ई-टेंडर बिड मदद",
    ],
    recommendedServices: [
      "epf-esi-registration",
      "accounting-bookkeeping",
      "audit-assurance",
      "tender-filing",
    ],
    nearbySlugs: ["littipara", "maheshpur", "dumka", "pakuria"],
    faqs: [
      {
        question: "Can Amrapara labour and transport contractors manage monthly EPF/ESIC returns remotely?",
        hiQuestion: "क्या अमड़ापाड़ा के ठेकेदार हर महीने EPF/ESIC रिटर्न बिना ऑफिस आए करवा सकते हैं?",
        answer:
          "Yes. Once registered, simply send your monthly attendance and wage sheet on WhatsApp before the 10th; we generate your EPFO ECR and ESIC challans ahead of the 15th deadline.",
        hiAnswer:
          "हाँ। रजिस्ट्रेशन के बाद हर महीने की 10 तारीख तक कर्मचारियों की हाजिरी और वेतन लिस्ट WhatsApp करें—हम 15 तारीख से पहले ECR चालान तैयार कर देते हैं।",
      },
      {
        question: "Do you handle Partnership Firm registration and GST for new Amrapara contractors?",
        hiQuestion: "क्या आप अमड़ापाड़ा में नई पार्टनरशिप फर्म और GST रजिस्ट्रेशन भी करते हैं?",
        answer:
          "Yes. We draft your partnership deed, apply for Firm PAN, complete GST registration, and issue Class 3 DSC so your firm is tender-ready.",
        hiAnswer:
          "हाँ। हम पार्टनरशिप डीड, फर्म PAN, GST और Class 3 DSC तीनों की प्रक्रिया पूरी करवाते हैं।",
      },
      {
        question: "Do you prepare year-end accounts for Tax Audit in Amrapara?",
        hiQuestion: "क्या आप अमड़ापाड़ा की फर्मों के लिए टैक्स ऑडिट के हिसाब तैयार करते हैं?",
        answer:
          "Yes. We reconcile Tally books with GST returns, 26AS/AIS TDS records, and bank statements to keep audit files accurate before October.",
        hiAnswer:
          "हाँ। हम टैली, GST रिटर्न, 26AS TDS और बैंक स्टेटमेंट का मिलान कर समय पर ऑडिट फाइल तैयार करते हैं।",
      },
    ],
  },
  {
    slug: "pakuria",
    name: "Pakuria",
    hiName: "पाकुड़िया",
    district: "Pakur",
    hiDistrict: "पाकुड़",
    state: "Jharkhand",
    hiState: "झारखंड",
    gstStateCode: "20",
    pinCodes: ["816117"],
    regionGroup: "pakur-block",
    distanceFromPakur: "Approx. 45 km south of Pakur",
    hiDistanceFromPakur: "पाकुड़ से लगभग 45 किमी दक्षिण",
    travelRoute: "Maheshpur–Pakuria–Dumka border road",
    hiTravelRoute: "महेशपुर–पाकुड़िया–दुमका सीमा मार्ग",
    seoTitle: "GST, ITR & FSSAI Tax Consultant in Pakuria, Pakur (816117)",
    seoDescription:
      "Convenient WhatsApp & Pakur-office GST filing, ITR returns, FSSAI food license, MSME Udyam, and accounting for traders in Pakuria (816117).",
    summary:
      "Businesses, rice mills, kirana merchants, and individuals in Pakuria (PIN 816117) rely on ASAD Accounting & Tax Solution for GST registration and returns, ITR filing, FSSAI licenses, and MSME Udyam certificates without repeated trips to district HQ.",
    hiSummary:
      "पाकुड़िया (पिन 816117) के व्यापारियों, राइस मिल, किराना दुकानदारों और नागरिकों के लिए बिना बार-बार जिला मुख्यालय आए GST, ITR, FSSAI और MSME उद्यम सेवाएं।",
    localEconomy:
      "Bordering Dumka and West Bengal's Birbhum district, Pakuria (816117) has active grain/rice mills, general merchants, agricultural suppliers, and local food outlets needing GST, FSSAI, and Udyam compliance.",
    hiLocalEconomy:
      "दुमका और पश्चिम बंगाल की सीमा के पास स्थित पाकुड़िया (816117) में राइस मिल, अनाज व्यापारी, किराना दुकान और स्थानीय व्यवसायी सक्रिय हैं जिन्हें GST, FSSAI और उद्यम पंजीकरण की आवश्यकता होती है।",
    complianceFocus: [
      "Remote WhatsApp document intake for Pakuria (816117) shops and mills",
      "FSSAI Basic & State Food Licenses for kirana, dairy, and rice/flour units",
      "ITR filing and balance sheet preparation for bank loans & renewals",
      "MSME Udyam registration and monthly/quarterly GST returns",
    ],
    hiComplianceFocus: [
      "पाकुड़िया (816117) के लिए WhatsApp द्वारा आसान डॉक्यूमेंट जांच और फाइलिंग",
      "किराना, डेयरी और राइस/आटा मिल के लिए FSSAI फूड लाइसेंस",
      "बैंक लोन व रिन्यूअल के लिए ITR फाइलिंग और बैलेंस शीट",
      "MSME उद्यम सर्टिफिकेट और मासिक/तिमाही GST रिटर्न",
    ],
    recommendedServices: [
      "gst-return-filing",
      "fssai-license",
      "msme-registration",
      "itr-filing",
    ],
    nearbySlugs: ["maheshpur", "murarai", "rampurhat", "dumka"],
    faqs: [
      {
        question: "Can Pakuria (816117) traders complete GST or FSSAI registration over WhatsApp?",
        hiQuestion: "क्या पाकुड़िया (816117) के व्यापारी WhatsApp से GST या FSSAI रजिस्ट्रेशन करवा सकते हैं?",
        answer:
          "Yes. Send clear photos of your PAN, Aadhaar, electricity bill, and bank details on WhatsApp. We review everything upfront, guide OTP verification, and deliver your certificate digitally.",
        hiAnswer:
          "हाँ। WhatsApp पर पैन, आधार, बिजली बिल और बैंक विवरण भेजें—हम कागज़ जांचकर आवेदन कर देते हैं और सर्टिफिकेट सीधे भेजते हैं।",
      },
      {
        question: "Do you help rice mills and agro-traders in Pakuria with CMA reports for bank limits?",
        hiQuestion: "क्या आप पाकुड़िया के राइस मिल और कृषि व्यापारियों के लिए बैंक लोन CMA रिपोर्ट बनाते हैं?",
        answer:
          "Yes. We prepare Trading/P&L statements, Balance Sheets, and CMA project reports tailored for agricultural and MSME working-capital loans.",
        hiAnswer:
          "हाँ। हम कृषि व MSME वर्किंग कैपिटल लोन के लिए बैलेंस शीट और CMA प्रोजेक्ट रिपोर्ट तैयार करते हैं।",
      },
      {
        question: "What if I want to meet in person before filing?",
        hiQuestion: "फाइलिंग से पहले अगर मैं ऑफिस आकर मिलना चाहूँ तो कहाँ आना होगा?",
        answer:
          "You can meet Md Asad Ansari directly at Shop No. 14, Mahatma Gandhi Bus Stand, Pakur (Mon–Sat, 10:00 AM to 8:30 PM).",
        hiAnswer:
          "आप सोमवार से शनिवार सुबह 10:00 से रात 8:30 बजे तक दुकान नं. 14, महात्मा गांधी बस स्टैंड, पाकुड़ में सीधे मो. असद अंसारी से मिल सकते हैं।",
      },
    ],
  },
  {
    slug: "barharwa",
    name: "Barharwa",
    hiName: "बरहरवा",
    district: "Sahibganj",
    hiDistrict: "साहिबगंज",
    state: "Jharkhand",
    hiState: "झारखंड",
    gstStateCode: "20",
    pinCodes: ["816101"],
    regionGroup: "jharkhand-hub",
    distanceFromPakur: "Approx. 22 km north of Pakur",
    hiDistanceFromPakur: "पाकुड़ से लगभग 22 किमी उत्तर",
    travelRoute: "20-minute direct train (Pakur–Barharwa Jn.) or NH road link",
    hiTravelRoute: "पाकुड़–बरहरवा जंक्शन ट्रेन (20 मिनट) या सीधा सड़क मार्ग",
    seoTitle: "GST, ITR & CMA Report Consultant for Barharwa (816101)",
    seoDescription:
      "Fast GST registration, GSTR-1/3B returns, Tally bookkeeping, Company/LLP setup & CMA reports for Barharwa Junction traders, stone units & contractors.",
    summary:
      "Just one railway stop (~22 km) north of Pakur, ASAD Accounting & Tax Solution serves Barharwa Junction (PIN 816101) wholesale merchants, stone-chips suppliers, railway contractors, and retail firms with GST, Tally accounting, ITR, and bank CMA reports.",
    hiSummary:
      "पाकुड़ से मात्र 20 मिनट की दूरी पर बरहरवा जंक्शन (पिन 816101) के थोक व्यापारियों, स्टोन सप्लायरों, रेलवे ठेकेदारों और दुकानदारों के लिए GST, टैली, ITR और CMA रिपोर्ट सेवाएं।",
    localEconomy:
      "As a busy Sahibganj-district railway junction and commercial center, Barharwa sees high turnover in stone aggregate trading, hardware/FMCG wholesaling, and railway/civil works requiring disciplined GSTR-2B credit matching and audit-ready books.",
    hiLocalEconomy:
      "साहिबगंज जिले का प्रमुख रेलवे जंक्शन और व्यापारिक केंद्र होने के नाते बरहरवा में स्टोन व्यापार, थोक बाज़ार और रेलवे/सिविल ठेकेदारी काफी बड़ी है, जहाँ सही GSTR-2B मिलान और टैली हिसाब ज़रूरी होता है।",
    complianceFocus: [
      "GST registration & GSTR-2B ITC reconciliation for high-volume traders",
      "Railway/IREPS & Jharkhand e-tender Class 3 DSC and bid support",
      "Company (Pvt Ltd / OPC), LLP, and Partnership firm incorporation",
      "Balance sheet finalization and CMA reports for bank CC limits",
    ],
    hiComplianceFocus: [
      "थोक व्यापारियों के लिए GST रजिस्ट्रेशन और पूरा GSTR-2B ITC मिलान",
      "रेलवे (IREPS) और झारखंड ई-टेंडर के लिए Class 3 DSC व बिड मदद",
      "प्राइवेट लिमिटेड, OPC, LLP और पार्टनरशिप फर्म रजिस्ट्रेशन",
      "बैंक CC लिमिट के लिए बैलेंस शीट और CMA प्रोजेक्ट रिपोर्ट",
    ],
    recommendedServices: [
      "gst-registration",
      "gst-return-filing",
      "company-incorporation",
      "tender-filing",
    ],
    nearbySlugs: ["sahibganj", "farakka", "dhulian", "hiranpur"],
    faqs: [
      {
        question: "How convenient is it for Barharwa businesses to work with your Pakur office?",
        hiQuestion: "बरहरवा के व्यापारियों के लिए पाकुड़ ऑफिस से काम करवाना कितना आसान है?",
        answer:
          "Barharwa Junction is just 20–25 minutes from Pakur by train or road. Most routine GST, Tally, and ITR updates happen directly on WhatsApp, with quick in-person meetings whenever needed.",
        hiAnswer:
          "बरहरवा जंक्शन से पाकुड़ ट्रेन या सड़क मार्ग से मात्र 20–25 मिनट की दूरी पर है। रोज़मर्रा के काम WhatsApp पर हो जाते हैं और ज़रूरत पर सीधे ऑफिस में मुलाकात भी आसान है।",
      },
      {
        question: "Do you handle Jharkhand state GST (Code 20) filings for Barharwa firms trading into West Bengal?",
        hiQuestion: "क्या आप बरहरवा से पश्चिम बंगाल माल भेजने वालों का IGST और ई-वे बिल हिसाब देखते हैं?",
        answer:
          "Yes. Both Barharwa and Pakur fall under Jharkhand GST State Code 20, and we reconcile inter-state IGST sales to Farakka, Dhulian, and Malda alongside intra-state CGST/SGST bills.",
        hiAnswer:
          "हाँ। बरहरवा और पाकुड़ दोनों झारखंड (कोड 20) में आते हैं; हम फरक्का, धूलियान और बंगाल भेजे जाने वाले माल की IGST व ई-वे बिल एंट्री सही ढंग से मिलाते हैं।",
      },
      {
        question: "Can you register a Private Limited Company or LLP for a Barharwa entrepreneur?",
        hiQuestion: "क्या आप बरहरवा के व्यापारियों के लिए Pvt Ltd कंपनी या LLP रजिस्टर करते हैं?",
        answer:
          "Yes. We complete MCA SPICe+ incorporation, DSC/DIN, MOA/AOA, PAN, TAN, and GST setup end-to-end.",
        hiAnswer:
          "हाँ। हम MCA SPICe+ के ज़रिए नाम मंज़ूरी, DSC, DIN, MOA/AOA, PAN, TAN और GST तक पूरा काम करवाते हैं।",
      },
    ],
  },
  {
    slug: "sahibganj",
    name: "Sahibganj",
    hiName: "साहिबगंज",
    district: "Sahibganj",
    hiDistrict: "साहिबगंज",
    state: "Jharkhand",
    hiState: "झारखंड",
    gstStateCode: "20",
    pinCodes: ["816109"],
    regionGroup: "jharkhand-hub",
    distanceFromPakur: "Approx. 72 km north of Pakur",
    hiDistanceFromPakur: "पाकुड़ से लगभग 72 किमी उत्तर",
    travelRoute: "Sahibganj–Barharwa–Pakur rail loop line & NH highway",
    hiTravelRoute: "साहिबगंज–बरहरवा–पाकुड़ रेल और NH मार्ग",
    seoTitle: "Accounting, GST & Company Registration in Sahibganj",
    seoDescription:
      "Tax consultancy, GST returns, ITR, audit schedules, Company/LLP setup & CMA bank loan reports for businesses in Sahibganj (816109), Jharkhand.",
    summary:
      "ASAD Accounting & Tax Solution supports Sahibganj (PIN 816109) wholesalers, river-port logistics firms, civil contractors, and startups across the Santhal Pargana rail belt with GST, ITR, Tally accounting, CMA reports, and MCA company incorporation.",
    hiSummary:
      "साहिबगंज (पिन 816109) के थोक व्यापारियों, ट्रांसपोर्ट व लॉजिस्टिक्स व्यवसाय, ठेकेदारों और स्टार्टअप्स के लिए GST, ITR, टैली अकाउंटिंग, CMA रिपोर्ट और कंपनी रजिस्ट्रेशन।",
    localEconomy:
      "As the Ganga river-port district headquarters north of Pakur, Sahibganj blends wholesale grain/FMCG trade, inland logistics, construction contracting, and emerging MSMEs needing structured financial reporting and corporate registrations.",
    hiLocalEconomy:
      "गंगा किनारे बसा साहिबगंज जिला मुख्यालय थोक अनाज व FMCG व्यापार, नदी व सड़क परिवहन, ठेकेदारी और नए MSME उद्योगों का प्रमुख केंद्र है।",
    complianceFocus: [
      "Private Limited, OPC, LLP & Partnership registration on MCA/ROF",
      "Monthly Tally bookkeeping, GSTR-1/3B/9 & Tax Audit file schedules",
      "CMA project reports for MSME & wholesale working capital limits",
      "Trademark registration, FSSAI State licenses & EPF/ESIC compliance",
    ],
    hiComplianceFocus: [
      "MCA पर प्राइवेट लिमिटेड, OPC, LLP और पार्टनरशिप फर्म सेटअप",
      "मासिक टैली अकाउंटिंग, GSTR-1/3B/9 और टैक्स ऑडिट शेड्यूल",
      "MSME और थोक व्यापार के बैंक लोन के लिए CMA प्रोजेक्ट रिपोर्ट",
      "ट्रेडमार्क, FSSAI स्टेट लाइसेंस और EPF/ESIC फाइलिंग",
    ],
    recommendedServices: [
      "company-incorporation",
      "audit-assurance",
      "balance-sheet-finalization",
      "trademark-registration",
    ],
    nearbySlugs: ["barharwa", "godda", "farakka", "littipara"],
    faqs: [
      {
        question: "How do Sahibganj businesses send bills and bank statements for monthly accounting?",
        hiQuestion: "साहिबगंज के व्यवसायी मासिक अकाउंटिंग के लिए बिल और स्टेटमेंट कैसे भेज सकते हैं?",
        answer:
          "Clients in Sahibganj send PDFs of bank statements and digital/scanned sales-purchase bills via WhatsApp or email (taxexpertthe@gmail.com). We maintain your Tally books and send monthly P&L and GST summaries digitally.",
        hiAnswer:
          "साहिबगंज के क्लाइंट्स WhatsApp या ईमेल (taxexpertthe@gmail.com) से बैंक स्टेटमेंट PDF और बिल भेजते हैं; हम टैली अपडेट कर मासिक रिपोर्ट व GST सारांश भेज देते हैं।",
      },
      {
        question: "Can Sahibganj food and dairy distributors get FSSAI State Licenses and Trademarks?",
        hiQuestion: "क्या साहिबगंज के फ़ूड व डेयरी डिस्ट्रीब्यूटर FSSAI स्टेट लाइसेंस और ट्रेडमार्क ले सकते हैं?",
        answer:
          "Yes. We file FoSCoS FSSAI State Licenses as well as IP India trademark applications with the 50% MSME Udyam fee discount.",
        hiAnswer:
          "हाँ। हम FoSCoS पोर्टल पर FSSAI स्टेट लाइसेंस और MSME उद्यम 50% छूट के साथ ट्रेडमार्क आवेदन दोनों संभालते हैं।",
      },
      {
        question: "Are your services valid across all of Jharkhand?",
        hiQuestion: "क्या आपकी सेवाएं पूरे झारखंड में मान्य हैं?",
        answer:
          "Yes. GST, Income Tax, MCA, Udyam, FoSCoS, EPFO, and IP India are central/state online portals—all filings prepared by our CMA Finalist team are valid across Sahibganj and all of India.",
        hiAnswer:
          "हाँ। GST, इनकम टैक्स, MCA, उद्यम, FSSAI और EPFO सभी ऑनलाइन पोर्टल हैं—हमारी फाइलिंग साहिबगंज और पूरे भारत में मान्य है।",
      },
    ],
  },
  {
    slug: "dumka",
    name: "Dumka",
    hiName: "दुमका",
    district: "Dumka",
    hiDistrict: "दुमका",
    state: "Jharkhand",
    hiState: "झारखंड",
    gstStateCode: "20",
    pinCodes: ["814101"],
    regionGroup: "jharkhand-hub",
    distanceFromPakur: "Approx. 95 km southwest of Pakur",
    hiDistanceFromPakur: "पाकुड़ से लगभग 95 किमी दक्षिण-पश्चिम",
    travelRoute: "Pakur–Amrapara–Dumka or Rampurhat–Dumka highway",
    hiTravelRoute: "पाकुड़–अमड़ापाड़ा–दुमका या रामपुरहाट–दुमका मार्ग",
    seoTitle: "Tax, NGO 12A/80G & Tender Consultant for Dumka",
    seoDescription:
      "Divisional e-tender bid prep, NGO/Trust 12A & 80G, Company/LLP setup, CMA project reports & GST/ITR filing for Dumka (814101), Jharkhand.",
    summary:
      "Serving Dumka (PIN 814101)—Jharkhand's sub-capital and Santhal Pargana divisional headquarters—with NGO/Trust 12A & 80G filings, divisional e-tender support, CMA loan project reports, Company/LLP setup, and GST/ITR compliance.",
    hiSummary:
      "झारखंड की उप-राजधानी और संथाल परगना प्रमंडल मुख्यालय दुमका (पिन 814101) के लिए NGO 12A/80G, प्रमंडलीय ई-टेंडर, कंपनी रजिस्ट्रेशन, CMA रिपोर्ट और GST/ITR सेवाएं।",
    localEconomy:
      "As Santhal Pargana's administrative and educational hub, Dumka houses divisional government contractors, NGOs/charitable trusts seeking CSR and 12A/80G exemptions, medical/retail enterprises, and salaried professionals.",
    hiLocalEconomy:
      "संथाल परगना का प्रशासनिक और शैक्षणिक केंद्र होने के कारण दुमका में प्रमंडलीय ठेकेदार, CSR व 12A/80G की इच्छुक NGO संस्थाएं, शिक्षा व स्वास्थ्य संस्थान और व्यापारी बड़ी संख्या में हैं।",
    complianceFocus: [
      "NGO / Trust / Society formation, NITI Aayog Darpan, CSR-1 & 12A/80G",
      "Divisional PWD/RWD/Drinking Water e-tender DSC & financial bid compilation",
      "Company, LLP, and Section 8 incorporation on MCA SPICe+",
      "Income Tax Return (ITR), balance sheet audit schedules & CMA reports",
    ],
    hiComplianceFocus: [
      "NGO/ट्रस्ट/सोसाइटी रजिस्ट्रेशन, दर्पण, CSR-1 और 12A/80G प्रमाणपत्र",
      "प्रमंडलीय ई-टेंडर के लिए Class 3 DSC और तकनीकी-वित्तीय बिड तैयारी",
      "MCA SPICe+ पर कंपनी, LLP और Section 8 NGO सेटअप",
      "ITR फाइलिंग, ऑडिट फाइल और बैंक लोन CMA रिपोर्ट",
    ],
    recommendedServices: [
      "ngo-trust-registration",
      "tender-filing",
      "company-incorporation",
      "itr-filing",
    ],
    nearbySlugs: ["amrapara", "pakuria", "godda", "rampurhat"],
    faqs: [
      {
        question: "Can NGOs and Trusts based in Dumka get 12A, 80G, and CSR-1 done remotely?",
        hiQuestion: "क्या दुमका की NGO और ट्रस्ट संस्थाएं 12A, 80G और CSR-1 का काम ऑनलाइन करवा सकती हैं?",
        answer:
          "Yes. Send your registered Trust Deed or Society Certificate, PAN, audit accounts, and activity report via email or WhatsApp; we handle NITI Aayog Darpan, Form 10A/10AB (12A/80G), and MCA CSR-1 online.",
        hiAnswer:
          "हाँ। आप अपनी ट्रस्ट डीड या सोसाइटी सर्टिफिकेट, पैन और ऑडिट रिपोर्ट WhatsApp/ईमेल करें—हम दर्पण, फॉर्म 10A/10AB (12A/80G) और CSR-1 की पूरी फाइलिंग ऑनलाइन कर देते हैं।",
      },
      {
        question: "Do you assist Dumka civil contractors with turnover certificates and e-tender uploads?",
        hiQuestion: "क्या आप दुमका के सिविल ठेकेदारों के लिए ई-टेंडर अपलोड और वित्तीय फाइल तैयार करते हैं?",
        answer:
          "Yes. We maintain clean balance sheets, GST reconciliations, Class 3 DSC tokens, and NIT bid documents so contractors don't miss divisional tender deadlines.",
        hiAnswer:
          "हाँ। हम बैलेंस शीट, GST मिलान, Class 3 DSC और NIT बिड दस्तावेज़ तैयार करके समय पर टेंडर अपलोड में मदद करते हैं।",
      },
      {
        question: "Do you file ITRs for university, hospital, and government employees in Dumka?",
        hiQuestion: "क्या आप दुमका के विश्वविद्यालय, अस्पताल और सरकारी कर्मचारियों का ITR भरते हैं?",
        answer:
          "Yes, including capital gains, housing loan interest, 80C/80D deductions, and Form 16 + AIS verification.",
        hiAnswer:
          "हाँ, फॉर्म 16, AIS/26AS मिलान, होम लोन ब्याज और सभी वैध टैक्स छूट के साथ सटीक ITR फाइलिंग की जाती है।",
      },
    ],
  },
  {
    slug: "godda",
    name: "Godda",
    hiName: "गोड्डा",
    district: "Godda",
    hiDistrict: "गोड्डा",
    state: "Jharkhand",
    hiState: "झारखंड",
    gstStateCode: "20",
    pinCodes: ["814133"],
    regionGroup: "jharkhand-hub",
    distanceFromPakur: "Approx. 85 km west of Pakur",
    hiDistanceFromPakur: "पाकुड़ से लगभग 85 किमी पश्चिम",
    travelRoute: "NH-133A / Godda–Littipara–Hiranpur–Pakur highway",
    hiTravelRoute: "NH-133A / गोड्डा–लिट्टीपाड़ा–हिरणपुर–पाकुड़ मार्ग",
    seoTitle: "GST, EPF/ESI & Tax Consultant for Godda (814133)",
    seoDescription:
      "Vendor GST returns, EPFO/ESIC challans, Tally accounting, Company registration & CMA project reports for businesses and contractors in Godda (814133).",
    summary:
      "Connected directly along NH-133A, ASAD Accounting & Tax Solution assists Godda (PIN 814133) infrastructure vendors, civil contractors, traders, and service firms with GST, EPF/ESIC compliance, Tally bookkeeping, and CMA loan reports.",
    hiSummary:
      "NH-133A से जुड़े गोड्डा (पिन 814133) के इंफ्रास्ट्रक्चर वेंडरों, सिविल ठेकेदारों, व्यापारियों और फर्मों के लिए GST, EPF/ESIC, टैली अकाउंटिंग और CMA लोन रिपोर्ट सेवाएं।",
    localEconomy:
      "With major power, rail, and highway infrastructure activity alongside growing retail commerce, Godda vendors and subcontractors require strict GST compliance, timely EPF/ESIC challans, Class 3 DSCs, and organized audit ledgers.",
    hiLocalEconomy:
      "गोड्डा में पावर, रेल व सड़क परियोजनाओं और बढ़ते व्यापार के कारण सब-कॉन्ट्रैक्टरों और सप्लायरों को समय पर GST, EPF/ESIC चालान, DSC और साफ टैली हिसाब की विशेष आवश्यकता होती है।",
    complianceFocus: [
      "Sub-contractor GST billing, GSTR-2B credit matching & TDS compliance",
      "EPFO & ESIC registration and monthly challans for project staff",
      "Class 3 DSC tokens, GeM vendor setup & e-tender documentation",
      "CMA reports for equipment & working capital financing",
    ],
    hiComplianceFocus: [
      "कॉन्ट्रैक्टर व सप्लायरों के लिए GST, GSTR-2B मिलान और TDS हिसाब",
      "प्रोजेक्ट कर्मचारियों के लिए EPFO/ESIC रजिस्ट्रेशन और मासिक चालान",
      "Class 3 DSC टोकन, GeM वेंडर सेटअप और ई-टेंडर मदद",
      "मशीनरी व वर्किंग कैपिटल लोन के लिए CMA रिपोर्ट",
    ],
    recommendedServices: [
      "epf-esi-registration",
      "gst-return-filing",
      "dsc-registration",
      "balance-sheet-finalization",
    ],
    nearbySlugs: ["littipara", "hiranpur", "sahibganj", "dumka"],
    faqs: [
      {
        question: "Can Godda infrastructure subcontractors manage GST, EPF, and ESIC together?",
        hiQuestion: "क्या गोड्डा के ठेकेदार और वेंडर GST, EPF और ESIC तीनों काम एक साथ करवा सकते हैं?",
        answer:
          "Yes. Handling GST, TDS, Tally accounting, and monthly EPF/ESIC challans under one roof prevents mismatches between wage registers, GST invoices, and 26AS deductions.",
        hiAnswer:
          "हाँ। GST, TDS, टैली अकाउंटिंग और मासिक EPF/ESIC एक जगह होने से बिल, वेतन रजिस्टर और 26AS में कोई अंतर नहीं आता।",
      },
      {
        question: "How do Godda clients share documents without travelling?",
        hiQuestion: "गोड्डा से बिना यात्रा किए कागज़ और बिल कैसे भेजे जा सकते हैं?",
        answer:
          "Everything—from GST bills and Tally backups to DSC video KYC—works seamlessly via WhatsApp (+91 8797124734) and email.",
        hiAnswer:
          "GST बिल, बैंक स्टेटमेंट से लेकर DSC वीडियो KYC तक पूरा काम WhatsApp (+91 8797124734) और ईमेल के ज़रिए आसानी से हो जाता है।",
      },
      {
        question: "Do you also support Partnership or Pvt Ltd conversions for growing Godda contractors?",
        hiQuestion: "क्या आप गोड्डा के ठेकेदारों के लिए पार्टनरशिप या Pvt Ltd कंपनी रजिस्ट्रेशन भी करते हैं?",
        answer:
          "Yes. We help sole proprietors upgrade to Partnership Firms, LLPs, or Private Limited Companies when taking larger corporate or EPC contracts.",
        hiAnswer:
          "हाँ। बड़े कॉन्ट्रैक्ट लेने के लिए हम प्रोप्राइटरशिप को पार्टनरशिप, LLP या प्राइवेट लिमिटेड कंपनी में अपग्रेड करने में पूरी मदद करते हैं।",
      },
    ],
  },
  {
    slug: "farakka",
    name: "Farakka",
    hiName: "फरक्का",
    district: "Murshidabad",
    hiDistrict: "मुर्शिदाबाद",
    state: "West Bengal",
    hiState: "पश्चिम बंगाल",
    gstStateCode: "19",
    pinCodes: ["742212", "742236"],
    regionGroup: "bengal-border",
    distanceFromPakur: "Approx. 28 km east of Pakur",
    hiDistanceFromPakur: "पाकुड़ से लगभग 28 किमी पूर्व",
    travelRoute: "Pakur–Farakka border highway & NH-12 / Barharwa–Farakka corridor",
    hiTravelRoute: "पाकुड़–फरक्का सीमा मार्ग व NH-12 कॉरिडोर",
    seoTitle: "GST, EPF/ESI & Tax Consultant for Farakka, WB",
    seoDescription:
      "Inter-state GST/IGST filing (WB Code 19 & JH Code 20), EPF/ESIC, ITR, Tally accounting & contractor DSC support near Farakka (742212), Murshidabad.",
    summary:
      "Just ~28 km across the border from Pakur, ASAD Accounting & Tax Solution supports Farakka (Murshidabad, WB GST Code 19) contractors, logistics operators, and border traders with inter-state GST/IGST filings, e-way bills, EPF/ESIC, and ITR compliance.",
    hiSummary:
      "पाकुड़ से मात्र 28 किमी दूर फरक्का (मुर्शिदाबाद, पश्चिम बंगाल कोड 19) के ठेकेदारों, ट्रांसपोर्टरों और सीमावर्ती व्यापारियों के लिए अंतर-राज्यीय GST/IGST, ई-वे बिल, EPF/ESI और ITR सेवाएं।",
    localEconomy:
      "Home to the Farakka Barrage, NH-12 river crossing, power-plant vendors, and heavy Pakur–Murshidabad freight movement, Farakka businesses deal constantly with cross-border IGST invoicing between West Bengal (19) and Jharkhand (20).",
    hiLocalEconomy:
      "फरक्का बैराज, NH-12 और पावर प्लांट वेंडर नेटवर्क के कारण यहाँ पश्चिम बंगाल (कोड 19) और झारखंड (कोड 20) के बीच भारी माल ढुलाई और अंतर-राज्यीय IGST/ई-वे बिल लेनदेन होता है।",
    complianceFocus: [
      "Inter-state IGST vs CGST/SGST compliance across WB (19) and JH (20)",
      "Vendor EPF, ESIC challans & WB/Central e-tender Class 3 DSC setup",
      "GSTR-1/3B filing, e-way bill reconciliation & Tally BRS",
      "ITR filing, FSSAI licenses, and MSME Udyam certificates",
    ],
    hiComplianceFocus: [
      "पश्चिम बंगाल (19) व झारखंड (20) के बीच सही IGST और CGST/SGST फाइलिंग",
      "वेंडरों के लिए EPF, ESIC चालान और ई-टेंडर Class 3 DSC सेटअप",
      "GSTR-1/3B, ई-वे बिल मिलान और टैली बैंक रीकंसिलिएशन",
      "ITR फाइलिंग, FSSAI और MSME उद्यम सर्टिफिकेट",
    ],
    recommendedServices: [
      "gst-return-filing",
      "epf-esi-registration",
      "accounting-bookkeeping",
      "tender-filing",
    ],
    nearbySlugs: ["dhulian", "barharwa", "murarai", "sahibganj"],
    faqs: [
      {
        question: "Can a Pakur-based consultant file GST returns for a business registered in Farakka (West Bengal)?",
        hiQuestion: "क्या पाकुड़ से फरक्का (पश्चिम बंगाल) में रजिस्टर्ड बिज़नेस का GST रिटर्न फाइल हो सकता है?",
        answer:
          "Yes. GST (gst.gov.in) is a unified national portal. We handle West Bengal (State Code 19) GST registrations and monthly returns as seamlessly as Jharkhand (State Code 20), and Farakka is only ~28 km from our office.",
        hiAnswer:
          "हाँ। GST एक राष्ट्रीय पोर्टल है—हम पश्चिम बंगाल (कोड 19) और झारखंड (कोड 20) दोनों राज्यों के GST रजिस्ट्रेशन व रिटर्न संभालते हैं, और फरक्का हमारे ऑफिस से मात्र 28 किमी दूर है।",
      },
      {
        question: "Do you advise on inter-state e-way bills and IGST for Jharkhand-to-Farakka supplies?",
        hiQuestion: "क्या आप झारखंड से फरक्का सप्लाई पर IGST और ई-वे बिल की सही जानकारी देते हैं?",
        answer:
          "Yes. We ensure proper IGST charging on inter-state B2B/B2C invoices, HSN accuracy, and e-way bill matching in GSTR-1.",
        hiAnswer:
          "हाँ। हम अंतर-राज्यीय बिलों पर सही IGST, HSN कोड और GSTR-1 में ई-वे बिल का पूरा मिलान सुनिश्चित करते हैं।",
      },
      {
        question: "Do you help Farakka contractors on wbtenders.gov.in and CPPP?",
        hiQuestion: "क्या आप फरक्का के ठेकेदारों को बंगाल ई-टेंडर (wbtenders.gov.in) और CPPP पर मदद करते हैं?",
        answer:
          "Yes, including Class 3 Combo DSC issuance, turnover/balance sheet prep, and EPF/ESIC compliance needed in tender eligibility.",
        hiAnswer:
          "हाँ, Class 3 कॉम्बो DSC, बैलेंस शीट व टर्नओवर फाइल और EPF/ESIC अनुपालन में पूरी मदद मिलती है।",
      },
    ],
  },
  {
    slug: "dhulian",
    name: "Dhulian",
    hiName: "धूलियान",
    district: "Murshidabad",
    hiDistrict: "मुर्शिदाबाद",
    state: "West Bengal",
    hiState: "पश्चिम बंगाल",
    gstStateCode: "19",
    pinCodes: ["742202"],
    regionGroup: "bengal-border",
    distanceFromPakur: "Approx. 20 km east of Pakur",
    hiDistanceFromPakur: "पाकुड़ से लगभग 20 किमी पूर्व",
    travelRoute: "Pakur–Dhulian border road (35 minutes from Bus Stand, Pakur)",
    hiTravelRoute: "पाकुड़–धूलियान सीमा मार्ग (बस स्टैंड से लगभग 35 मिनट)",
    seoTitle: "GST, Tally & ITR Services for Dhulian, Murshidabad",
    seoDescription:
      "GST registration, monthly GSTR-1/3B, Tally bookkeeping, ITR & FSSAI licensing for Dhulian (742202) wholesale, textile & border merchants.",
    summary:
      "Less than 20 km east of Pakur, ASAD Accounting & Tax Solution supports Dhulian (Murshidabad, PIN 742202) wholesale traders, textile/garment merchants, agro-dealers, and retail shops with GST returns, Tally accounting, ITR, and cross-border compliance.",
    hiSummary:
      "पाकुड़ से मात्र 20 किमी दूर धूलियान (मुर्शिदाबाद, पिन 742202) के थोक व्यापारियों, कपड़ा व किराना कारोबारियों के लिए GST रिटर्न, टैली अकाउंटिंग, ITR और लाइसेंस सेवाएं।",
    localEconomy:
      "Dhulian has deep daily trade links with Pakur across textiles, groceries, hardware, and regional distribution—meaning merchants frequently manage West Bengal GST (19) alongside cross-border Jharkhand purchases.",
    hiLocalEconomy:
      "धूलियान और पाकुड़ के बीच कपड़ा, किराना, हार्डवेयर और थोक माल का रोज़ाना बड़ा व्यापार होता है, जहाँ बंगाल GST (19) और झारखंड खरीद के बीच सटीक ITC मिलान जरूरी है।",
    complianceFocus: [
      "GSTR-2B input credit reconciliation on interstate & intrastate purchases",
      "Daily Tally sales/purchase entry, party ledgers & BRS",
      "ITR filing, Balance Sheet finalization & bank CC limit CMA data",
      "MSME Udyam, FSSAI registration & Trademark name protection",
    ],
    hiComplianceFocus: [
      "अंतर-राज्यीय व स्थानीय खरीद पर GSTR-2B इनपुट टैक्स क्रेडिट का पूरा मिलान",
      "रोज़ाना टैली एंट्री, पार्टी खाता और बैंक मिलान (BRS)",
      "ITR फाइलिंग, बैलेंस शीट और बैंक CC लिमिट के लिए CMA रिपोर्ट",
      "MSME उद्यम, FSSAI और ब्रांड ट्रेडमार्क रजिस्ट्रेशन",
    ],
    recommendedServices: [
      "gst-return-filing",
      "accounting-bookkeeping",
      "balance-sheet-finalization",
      "trademark-registration",
    ],
    nearbySlugs: ["farakka", "barharwa", "murarai", "hiranpur"],
    faqs: [
      {
        question: "Can Dhulian wholesalers claim full ITC on GST purchases made from Jharkhand or Kolkata?",
        hiQuestion: "क्या धूलियान के थोक व्यापारी झारखंड या कोलकाता से हुई खरीद का पूरा GST क्रेडिट (ITC) ले सकते हैं?",
        answer:
          "Yes, provided the supplier uploads the invoice in GSTR-1 as IGST (for Jharkhand/out-of-state) or CGST/SGST (within WB) and it reflects in your GSTR-2B. We reconcile GSTR-2B every month before filing.",
        hiAnswer:
          "हाँ, बशर्ते सप्लायर ने सही IGST/CGST बिल GSTR-1 में डाला हो और वह आपके GSTR-2B में दिख रहा हो। हम हर महीने फाइलिंग से पहले इसका पूरा मिलान करते हैं।",
      },
      {
        question: "How close is Dhulian to your Pakur office?",
        hiQuestion: "धूलियान से आपका पाकुड़ ऑफिस कितनी दूर है?",
        answer:
          "Dhulian is roughly 20 km (~35–40 minutes) from Shop No. 14, Mahatma Gandhi Bus Stand, Pakur—making both in-person visits and quick WhatsApp filings effortless.",
        hiAnswer:
          "धूलियान हमारे पाकुड़ बस स्टैंड ऑफिस से लगभग 20 किमी (35–40 मिनट) की दूरी पर है, इसलिए मिलना और WhatsApp से काम कराना दोनों बहुत आसान हैं।",
      },
      {
        question: "Do you also help Dhulian brands register Trademarks or FSSAI licenses?",
        hiQuestion: "क्या आप धूलियान के व्यापारियों के लिए ट्रेडमार्क और FSSAI लाइसेंस भी बनवाते हैं?",
        answer:
          "Yes. We file both IP India trademark applications (with 50% Udyam fee discount if eligible) and FoSCoS FSSAI food registrations.",
        hiAnswer:
          "हाँ। हम IP इंडिया ट्रेडमार्क (उद्यम होने पर 50% सरकारी फीस छूट सहित) और FSSAI फ़ूड लाइसेंस दोनों बनवाते हैं।",
      },
    ],
  },
  {
    slug: "murarai",
    name: "Murarai",
    hiName: "मुरारई",
    district: "Birbhum",
    hiDistrict: "बीरभूम",
    state: "West Bengal",
    hiState: "पश्चिम बंगाल",
    gstStateCode: "19",
    pinCodes: ["731219"],
    regionGroup: "bengal-border",
    distanceFromPakur: "Approx. 26 km south of Pakur",
    hiDistanceFromPakur: "पाकुड़ से लगभग 26 किमी दक्षिण",
    travelRoute: "Pakur–Murarai–Rampurhat railway line (25 min train) & border road",
    hiTravelRoute: "पाकुड़–मुरारई–रामपुरहाट रेल लाइन (25 मिनट) और सड़क मार्ग",
    seoTitle: "GST, ITR & Accounting Consultant for Murarai, Birbhum",
    seoDescription:
      "Inter-state GST returns (WB Code 19), Tally books, CMA bank reports, MSME Udyam & ITR filing for Murarai (731219) stone, agro & retail traders.",
    summary:
      "Only 25 minutes south of Pakur by rail or road, ASAD Accounting & Tax Solution serves Murarai (Birbhum, WB PIN 731219) stone-trade suppliers, rice/agro-merchants, and local businesses with GST, Tally accounting, ITR, and CMA loan reports.",
    hiSummary:
      "पाकुड़ से ट्रेन या सड़क मार्ग से मात्र 25 मिनट की दूरी पर मुरारई (बीरभूम, पिन 731219) के स्टोन व्यापारियों, कृषि व किराना व्यवसायियों के लिए GST, टैली, ITR और CMA रिपोर्ट सेवाएं।",
    localEconomy:
      "Murarai sits directly on the Pakur–Rampurhat rail corridor and shares active stone-chip, rice, and retail supply chains with Jharkhand's Pakur district—requiring clean IGST invoicing, e-way bills, and bank-ready balance sheets.",
    hiLocalEconomy:
      "पाकुड़–रामपुरहाट रेल मार्ग पर स्थित मुरारई का पाकुड़ से स्टोन, अनाज और थोक माल का गहरा व्यापारिक जुड़ाव है, जहाँ सही IGST बिलिंग, ई-वे बिल और बैलेंस शीट ज़रूरी होती है।",
    complianceFocus: [
      "West Bengal GST (19) registration, GSTR-1/3B & e-way bill reconciliation",
      "Tally bookkeeping, BRS & annual Balance Sheet / Audit schedules",
      "CMA bank loan reports for trading & transport working capital",
      "ITR filing, FSSAI basic/state licenses & MSME Udyam setup",
    ],
    hiComplianceFocus: [
      "पश्चिम बंगाल GST (19) रजिस्ट्रेशन, GSTR-1/3B और ई-वे बिल मिलान",
      "टैली अकाउंटिंग, बैंक मिलान (BRS) और सालाना बैलेंस शीट",
      "व्यापार और ट्रांसपोर्ट बैंक लोन के लिए CMA प्रोजेक्ट रिपोर्ट",
      "ITR फाइलिंग, FSSAI लाइसेंस और MSME उद्यम सेटअप",
    ],
    recommendedServices: [
      "gst-registration",
      "accounting-bookkeeping",
      "balance-sheet-finalization",
      "itr-filing",
    ],
    nearbySlugs: ["rampurhat", "pakuria", "maheshpur", "farakka"],
    faqs: [
      {
        question: "Do Murarai traders dealing with Pakur quarries/crushers need special GST care?",
        hiQuestion: "क्या पाकुड़ से जुड़े मुरारई के व्यापारियों को GST में खास सावधानी रखनी चाहिए?",
        answer:
          "Yes. Because Pakur is Jharkhand (Code 20) and Murarai is West Bengal (Code 19), inter-state transactions require IGST, proper HSN codes, and matching e-way bills so ITC isn't blocked.",
        hiAnswer:
          "हाँ। पाकुड़ झारखंड (कोड 20) और मुरारई बंगाल (कोड 19) में होने से अंतर-राज्यीय व्यापार पर सही IGST, HSN कोड और ई-वे बिल मिलान ज़रूरी है ताकि आपका ITC सुरक्षित रहे।",
      },
      {
        question: "How quickly can Murarai clients reach your Pakur Bus Stand office?",
        hiQuestion: "मुरारई से पाकुड़ बस स्टैंड ऑफिस पहुँचने में कितना समय लगता है?",
        answer:
          "Frequent local and express trains take just 20–25 minutes between Murarai and Pakur Station, and Bus Stand is right in town—or you can send documents on WhatsApp anytime.",
        hiAnswer:
          "मुरारई से पाकुड़ ट्रेन से मात्र 20–25 मिनट का रास्ता है, या आप कभी भी WhatsApp पर कागज़ भेजकर अपना काम करवा सकते हैं।",
      },
      {
        question: "Can you prepare Balance Sheets and 3-year ITRs for Murarai bank loan applicants?",
        hiQuestion: "क्या आप मुरारई के लोन आवेदकों के लिए बैलेंस शीट और 3 साल का ITR तैयार करते हैं?",
        answer:
          "Yes. We handle ITRs, Profit & Loss accounts, Balance Sheets, and CMA project reports accepted by West Bengal and nationalized banks.",
        hiAnswer:
          "हाँ। हम राष्ट्रीयकृत व ग्रामीण बैंकों के लिए बैलेंस शीट, ITR और CMA प्रोजेक्ट रिपोर्ट तैयार करते हैं।",
      },
    ],
  },
  {
    slug: "rampurhat",
    name: "Rampurhat",
    hiName: "रामपुरहाट",
    district: "Birbhum",
    hiDistrict: "बीरभूम",
    state: "West Bengal",
    hiState: "पश्चिम बंगाल",
    gstStateCode: "19",
    pinCodes: ["731224"],
    regionGroup: "bengal-border",
    distanceFromPakur: "Approx. 52 km south of Pakur",
    hiDistanceFromPakur: "पाकुड़ से लगभग 52 किमी दक्षिण",
    travelRoute: "Howrah–Sahibganj railway loop (50 min direct train) & NH-14 corridor",
    hiTravelRoute: "हावड़ा–साहिबगंज रेल लूप (50 मिनट) और NH-14 मार्ग",
    seoTitle: "Tax, Company & GST Consultant for Rampurhat, Birbhum",
    seoDescription:
      "Company/LLP incorporation, Trademark, FSSAI, GST returns, ITR & CMA project reports for Rampurhat (731224), Birbhum businesses and clinics.",
    summary:
      "Serving Rampurhat (Birbhum, WB PIN 731224) commercial hubs, healthcare/diagnostic clinics, hospitality businesses, and wholesale distributors with Company/LLP registration, Trademark protection, GST returns, ITR, and CMA project reports.",
    hiSummary:
      "रामपुरहाट (बीरभूम, पिन 731224) के व्यापारियों, क्लिनिक व होटल व्यवसाय, और डिस्ट्रीब्यूटर्स के लिए कंपनी/LLP रजिस्ट्रेशन, ट्रेडमार्क, GST, ITR और CMA प्रोजेक्ट रिपोर्ट सेवाएं।",
    localEconomy:
      "As northern Birbhum's major commercial, medical, and hospitality junction, Rampurhat businesses frequently need Private Limited/LLP incorporations, Trademark protection, FSSAI State licenses, professional ITRs, and cross-border WB-Jharkhand GST compliance.",
    hiLocalEconomy:
      "उत्तरी बीरभूम का बड़ा व्यापारिक, चिकित्सा और होटल केंद्र होने के नाते रामपुरहाट में Pvt Ltd/LLP कंपनी, ब्रांड ट्रेडमार्क, FSSAI लाइसेंस, ITR और अंतर-राज्यीय GST सेवाओं की काफी मांग है।",
    complianceFocus: [
      "Private Limited, OPC, LLP & Partnership registration across West Bengal",
      "Trademark filing (IP India), FSSAI licenses for hotels & food businesses",
      "GST monthly filings, Tax Audit prep & doctor/consultant ITR-3/ITR-4",
      "CMA project reports for clinic, hotel, and wholesale expansion loans",
    ],
    hiComplianceFocus: [
      "पश्चिम बंगाल में प्राइवेट लिमिटेड, OPC, LLP और पार्टनरशिप रजिस्ट्रेशन",
      "होटल व फ़ूड बिज़नेस के लिए FSSAI लाइसेंस और ब्रांड ट्रेडमार्क",
      "मासिक GST रिटर्न, टैक्स ऑडिट तैयारी और प्रोफेशनल ITR फाइलिंग",
      "क्लिनिक, होटल और व्यापार विस्तार लोन के लिए CMA प्रोजेक्ट रिपोर्ट",
    ],
    recommendedServices: [
      "company-incorporation",
      "trademark-registration",
      "fssai-license",
      "itr-filing",
    ],
    nearbySlugs: ["murarai", "pakuria", "dumka", "maheshpur"],
    faqs: [
      {
        question: "Do you handle MCA Company, LLP, and Trademark filings for Rampurhat businesses?",
        hiQuestion: "क्या आप रामपुरहाट के बिज़नेस के लिए कंपनी, LLP और ट्रेडमार्क रजिस्ट्रेशन करते हैं?",
        answer:
          "Yes. MCA SPICe+ incorporations and IP India trademark filings are 100% digital portals—we serve West Bengal companies and brands end-to-end via video KYC, WhatsApp, and email.",
        hiAnswer:
          "हाँ। MCA कंपनी और IP इंडिया ट्रेडमार्क पूरी तरह ऑनलाइन पोर्टल हैं—हम वीडियो KYC, WhatsApp और ईमेल से पूरा काम करते हैं।",
      },
      {
        question: "Can Rampurhat doctors, clinics, and hotels file ITR and GST with your firm?",
        hiQuestion: "क्या रामपुरहाट के डॉक्टर, क्लिनिक और होटल आपसे ITR और GST फाइलिंग करवा सकते हैं?",
        answer:
          "Yes. We file professional ITR-3/ITR-4 (including Section 44ADA presumptive calculations), maintain Tally books, and handle hotel/restaurant GST and FSSAI State licenses.",
        hiAnswer:
          "हाँ। हम प्रोफेशनल ITR (धारा 44ADA सहित), टैली अकाउंटिंग और होटल-रेस्टोरेंट का GST व FSSAI काम संभालते हैं।",
      },
      {
        question: "How is Rampurhat connected to Pakur if we want an in-person consultation?",
        hiQuestion: "अगर आमने-सामने मिलना हो तो रामपुरहाट से पाकुड़ कैसे जुड़ता है?",
        answer:
          "Rampurhat and Pakur sit on the same main railway line (~45–55 minutes by train), making quick in-person CMA loan or business setup meetings easy alongside daily WhatsApp support.",
        hiAnswer:
          "रामपुरहाट और पाकुड़ एक ही मुख्य रेल लाइन पर (~45–55 मिनट) हैं, इसलिए लोन या नए बिज़नेस की मीटिंग के लिए आना भी बहुत आसान है।",
      },
    ],
  },
];

export function getAllLocalAreas(): LocalArea[] {
  return localAreas;
}

export function getLocalAreaBySlug(slug: string): LocalArea | undefined {
  return localAreas.find((area) => area.slug === slug);
}

export function getLocalAreasByGroup(groupId: RegionGroupId): LocalArea[] {
  return localAreas.filter((area) => area.regionGroup === groupId);
}
