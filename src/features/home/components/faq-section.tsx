"use client";

import { Container } from "@/components/layout/container";
import { useId, useRef, useState } from "react";
import { useLanguage } from "@/lib/i18n";
import styles from "./faq-section.module.css";

const faqs = [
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
      "Either works. Visit our Bus Stand or Harindanga Bazar office in Pakur, or send clear photos of your papers on WhatsApp or email.",
    hiAnswer:
      "दोनों विकल्प हैं। आप पाकुड़ में हमारे बस स्टैंड या हरिणडांगा बाज़ार ऑफिस आ सकते हैं, या WhatsApp व ईमेल से साफ फोटो भेजकर काम करवा सकते हैं।",
  },
];

export function FAQSection() {
  const [expanded, setExpanded] = useState<number | null>(0);
  const id = useId();
  const pointer = useRef({ x: -1, y: -1 });
  const { lang, t } = useLanguage();
  const isHi = lang === "hi";

  return (
    <section aria-labelledby={`${id}-heading`} className="bg-surface py-16 sm:py-24">
      <Container>
        <h2 id={`${id}-heading`} className="mb-10 text-center text-3xl font-semibold tracking-tight text-brand-950 sm:mb-14 sm:text-4xl">
          {t("Common questions", "अक्सर पूछे जाने वाले सवाल")}
        </h2>
        <div className="mx-auto max-w-3xl">
          {faqs.map((faq, index) => {
            const open = expanded === index;
            return (
              <article
                key={faq.question}
                className={styles.row}
                data-expanded={open}
                onPointerMove={(event) => {
                  if (event.pointerType !== "mouse") return;
                  if (pointer.current.x === event.clientX && pointer.current.y === event.clientY) return;
                  pointer.current = { x: event.clientX, y: event.clientY };
                  setExpanded(index);
                }}
              >
                <h3>
                  <button
                    id={`${id}-question-${index}`}
                    type="button"
                    aria-expanded={open}
                    aria-controls={`${id}-answer-${index}`}
                    className={styles.trigger}
                    onClick={() => setExpanded(open ? null : index)}
                    onFocus={(event) => {
                      if (event.currentTarget.matches(":focus-visible")) setExpanded(index);
                    }}
                  >
                    <span>{isHi ? faq.hiQuestion : faq.question}</span>
                    <span aria-hidden="true" className={styles.icon} />
                  </button>
                </h3>
                <div
                  id={`${id}-answer-${index}`}
                  role="region"
                  aria-labelledby={`${id}-question-${index}`}
                  aria-hidden={!open}
                  className={styles.answer}
                >
                  <div className={styles.clip}>
                    <p className={styles.copy}>{isHi ? faq.hiAnswer : faq.answer}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
