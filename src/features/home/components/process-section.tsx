"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import { Message01Icon, File01Icon, CheckmarkCircle01Icon, SentIcon } from "@hugeicons/core-free-icons";
import { Container } from "@/components/layout/container";
import { TaxCalendarCard } from "@/features/finance-widgets/components/tax-calendar-card";
import { useLanguage } from "@/lib/i18n";
import styles from "./process-section.module.css";

const steps = [
  {
    step: "01",
    title: "Tell us what you need",
    hiTitle: "अपनी ज़रूरत बताएं",
    description: "Call, WhatsApp, or visit our office. We tell you which papers to bring.",
    hiDescription: "फ़ोन, WhatsApp या ऑफिस में आकर बताएं। हम आपको ज़रूरी कागज़ों की लिस्ट देंगे।",
    icon: Message01Icon,
  },
  {
    step: "02",
    title: "We check and prepare",
    hiTitle: "हम कागज़ तैयार करते हैं",
    description: "We check your bills and papers, and prepare your return or form.",
    hiDescription: "हम आपके बिल और कागज़ जांचकर सही फॉर्म या रिटर्न तैयार करते हैं।",
    icon: File01Icon,
  },
  {
    step: "03",
    title: "You check and approve",
    hiTitle: "आप जांचें और मंज़ूरी दें",
    description: "We show you the exact figures first. Nothing is filed without your yes.",
    hiDescription: "फाइलिंग से पहले पूरा हिसाब आपको दिखाते हैं। आपकी हाँ के बाद ही आगे बढ़ते हैं।",
    icon: CheckmarkCircle01Icon,
  },
  {
    step: "04",
    title: "Filed and sent to you",
    hiTitle: "फाइलिंग और रसीद",
    description: "Once submitted on the portal, we send your receipt or certificate on WhatsApp.",
    hiDescription: "पोर्टल पर जमा होते ही रसीद या सर्टिफिकेट सीधे आपके WhatsApp पर मिल जाता है।",
    icon: SentIcon,
  },
];

export function ProcessSection() {
  const { lang, t } = useLanguage();
  const isHi = lang === "hi";

  return (
    <section aria-labelledby="process-heading" className="bg-background py-16 sm:py-24">
      <Container>
        <div className="rounded-[28px] bg-surface px-4 py-12 sm:rounded-[40px] sm:px-10 sm:py-20 lg:px-16">
          <div className="mx-auto max-w-xl text-center">
            <h2 id="process-heading" className="text-4xl font-semibold tracking-[-0.045em] text-foreground sm:text-5xl">
              {t("How we work", "हम कैसे काम करते हैं")}
            </h2>
            <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted sm:text-base">
              {t(
                "Four clear steps. You see every figure before anything goes online.",
                "चार आसान कदम। आपकी मंज़ूरी के बिना कोई भी फाइलिंग नहीं होती।"
              )}
            </p>
          </div>

          <ol className={styles.timeline}>
            {steps.map((item, index) => (
              <li key={item.step} className={`${styles.step} ${index === 0 ? styles.highlight : ""}`}>
                <div className={styles.visual} aria-hidden="true">
                  <div className={styles.icon}><HugeiconsIcon icon={item.icon} size={28} strokeWidth={1.5} /></div>
                  <span className={styles.number}>{item.step}</span>
                </div>
                <span className={styles.node} aria-hidden="true" />
                <div className={styles.copy}>
                  <h3 className="text-lg font-semibold leading-snug tracking-tight text-foreground sm:text-xl">
                    {isHi ? item.hiTitle : item.title}
                  </h3>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted">
                    {isHi ? item.hiDescription : item.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-16 space-y-8 sm:mt-24">
          <TaxCalendarCard />
        </div>
      </Container>
    </section>
  );
}
