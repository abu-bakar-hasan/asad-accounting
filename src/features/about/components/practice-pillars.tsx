"use client";

import { Container } from "@/components/layout/container";
import { useLanguage } from "@/lib/i18n";

export function PracticePillars() {
  const { t } = useLanguage();

  return (
    <section aria-labelledby="practice-pillars-heading" className="bg-surface py-16 sm:py-24">
      <Container className="space-y-10 sm:space-y-14">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div aria-hidden="true" className="mb-4 h-1 w-12 rounded-full bg-brand-800" />
            <h2
              id="practice-pillars-heading"
              className="text-3xl font-semibold leading-[1.14] tracking-[-0.045em] text-foreground sm:text-4xl lg:text-5xl"
            >
              {t("Built for clarity.", "साफ़ और आसान तरीका।")}
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-muted sm:text-base">
            {t("Plain answers without portal confusion.", "बिना उलझन के सीधी और सही सलाह।")}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-3">
          {/* Card 1: Forest Green Anchor */}
          <article className="flex min-h-[290px] flex-col justify-between rounded-[28px] border border-brand-900/60 bg-gradient-to-b from-brand-900 via-[#143E29] to-brand-950 p-7 text-white shadow-[0_14px_34px_-10px_rgba(16,45,32,0.3)] sm:p-8">
            <div className="space-y-1.5">
              <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                {t("CMA Finalist Review", "CMA फाइनलिस्ट जांच")}
              </h3>
              <p className="text-sm text-white/75">
                {t("Every return and report checked directly.", "हर रिटर्न और रिपोर्ट की खुद जांच।")}
              </p>
            </div>

            <div className="mt-6" aria-hidden="true">
              <svg viewBox="0 0 260 110" className="w-full" fill="none">
                <rect x="8" y="66" width="38" height="36" rx="8" fill="#FFFFFF" fillOpacity="0.14" />
                <rect x="58" y="48" width="38" height="54" rx="8" fill="#FFFFFF" fillOpacity="0.22" />
                <rect x="108" y="34" width="38" height="68" rx="8" fill="#A5BCA5" fillOpacity="0.55" />
                <rect x="158" y="18" width="38" height="84" rx="8" fill="#DCE9D8" fillOpacity="0.88" />
                <rect x="208" y="6" width="44" height="96" rx="10" fill="#FFFFFF" />
                <path d="M222 54l6 6 12-14" stroke="#17452D" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </article>

          {/* Card 2: Sage Wash */}
          <article className="flex min-h-[290px] flex-col justify-between rounded-[28px] border border-sage-200 bg-sage-50 p-7 sm:p-8">
            <div className="space-y-1.5">
              <h3 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                {t("Ahead of Deadlines", "तारीख से पहले काम")}
              </h3>
              <p className="text-sm text-muted">
                {t("GST & ITR dates tracked before late fees hit.", "लेट फीस से बचने के लिए समय से पहले रिमाइंडर।")}
              </p>
            </div>

            <div className="mt-6" aria-hidden="true">
              <svg viewBox="0 0 260 110" className="w-full" fill="none">
                <path
                  d="M14 82 C 58 80, 74 44, 118 48 C 160 52, 178 20, 246 22"
                  stroke="#DCE9D8"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
                <path
                  d="M14 82 C 58 80, 74 44, 118 48 C 160 52, 178 20, 246 22"
                  stroke="#17452D"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <circle cx="38" cy="78" r="6" fill="#FFFFFF" stroke="#829A86" strokeWidth="2.5" />
                <circle cx="118" cy="48" r="6" fill="#FFFFFF" stroke="#287A45" strokeWidth="2.5" />
                <circle cx="196" cy="26" r="6" fill="#FFFFFF" stroke="#17452D" strokeWidth="2.5" />
                <circle cx="242" cy="22" r="9" fill="#17452D" />
                <circle cx="242" cy="22" r="15" stroke="#287A45" strokeOpacity="0.25" strokeWidth="2" />
              </svg>
            </div>
          </article>

          {/* Card 3: Surface Neutral */}
          <article className="flex min-h-[290px] flex-col justify-between rounded-[28px] border border-border bg-background p-7 sm:p-8">
            <div className="space-y-1.5">
              <h3 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                {t("Office or WhatsApp", "ऑफिस या WhatsApp")}
              </h3>
              <p className="text-sm text-muted">
                {t("Meet in Pakur or share papers from your phone.", "ऑफिस में मिलें या सीधे फ़ोन से कागज़ भेजें।")}
              </p>
            </div>

            <div className="mt-6" aria-hidden="true">
              <svg viewBox="0 0 260 110" className="w-full" fill="none">
                <rect x="16" y="22" width="102" height="72" rx="14" fill="#FFFFFF" stroke="#DCE9D8" strokeWidth="2" />
                <path d="M32 45h48M32 58h68M32 71h38" stroke="#A5BCA5" strokeWidth="3" strokeLinecap="round" />
                <rect x="142" y="16" width="102" height="78" rx="14" fill="#EDF4E9" stroke="#C5D9C2" strokeWidth="2" />
                <circle cx="193" cy="46" r="13" fill="#17452D" />
                <path d="M187 46l4 4 8-9" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M168 72h50" stroke="#829A86" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </div>
          </article>
        </div>
      </Container>
    </section>
  );
}
