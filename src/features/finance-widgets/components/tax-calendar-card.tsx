"use client";

import { useState } from "react";
import Link from "next/link";
import { DayPicker } from "@daypicker/react";
import "@daypicker/react/style.css";
import { useLanguage } from "@/lib/i18n";
import styles from "./tax-calendar.module.css";

const filters = [
  { id: "All filings", en: "All filings", hi: "सभी तारीखें" },
  { id: "GST", en: "GST", hi: "GST" },
  { id: "Income Tax", en: "Income Tax", hi: "इनकम टैक्स" },
] as const;

type FilterId = (typeof filters)[number]["id"];

const rules = [
  {
    title: "GSTR-1",
    hiTitle: "GSTR-1",
    category: "GST",
    day: 11,
    months: null,
    description: "Last month's sales bills for monthly GST filers.",
    hiDescription: "मासिक GST रिटर्न भरने वालों के लिए पिछले महीने के बिक्री बिल।",
    source: "https://tutorial.gst.gov.in/downloads/news/welcome_kit_for_new_taxpyers.pdf",
  },
  {
    title: "GSTR-3B",
    hiTitle: "GSTR-3B",
    category: "GST",
    day: 20,
    months: null,
    description: "Monthly tax summary and payment (QRMP dates differ).",
    hiDescription: "मासिक टैक्स का सारांश और भुगतान (QRMP की तारीख अलग होती है)।",
    source: "https://tutorial.gst.gov.in/userguide/returns/Create_and_Submit_GSTR3B.htm",
  },
  {
    title: "Advance tax",
    hiTitle: "एडवांस टैक्स किस्त",
    category: "Income Tax",
    day: 15,
    months: [2, 5, 8, 11],
    description: "Quarterly tax payment due date (presumptive taxpayers usually pay by 15 March).",
    hiDescription: "तिमाही एडवांस टैक्स जमा करने की तारीख (प्रिज़म्प्टिव टैक्स 15 मार्च तक)।",
    source: "https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/tax-payments?mobile-app=1",
  },
];

export function TaxCalendarCard() {
  const { lang, t } = useLanguage();
  const isHi = lang === "hi";
  const [month, setMonth] = useState(() => new Date(new Date().getFullYear(), new Date().getMonth(), 1));
  const [selected, setSelected] = useState<Date | undefined>();
  const [filter, setFilter] = useState<FilterId>("All filings");

  const filings = rules.filter(
    (rule) =>
      (filter === "All filings" || rule.category === filter) &&
      (!rule.months || rule.months.includes(month.getMonth()))
  );
  const dates = filings.map((rule) => new Date(month.getFullYear(), month.getMonth(), rule.day));
  const visible = selected ? filings.filter((rule) => rule.day === selected.getDate()) : filings;
  const dateLabel = selected
    ? selected.toLocaleDateString(isHi ? "hi-IN" : "en-IN", { day: "numeric", month: "long", year: "numeric" })
    : month.toLocaleDateString(isHi ? "hi-IN" : "en-IN", { month: "long", year: "numeric" });

  return (
    <section aria-labelledby="filing-calendar-heading" className="grid items-start gap-10 lg:grid-cols-[.85fr_1.15fr] lg:gap-20">
      <div className="lg:pt-8">
        <h2 id="filing-calendar-heading" className="text-4xl font-semibold leading-[1.12] tracking-[-0.045em] text-foreground sm:text-5xl">
          {isHi ? (
            <>
              तारीख से पहले
              <br />
              तैयार रहें।
            </>
          ) : (
            <>
              Stay ahead
              <br />
              of due dates.
            </>
          )}
        </h2>
        <p className="mt-5 max-w-sm text-base leading-relaxed text-muted">
          {t(
            "Tap a highlighted date to see what is due.",
            "तारीख चुनकर GST और टैक्स की आखिरी तारीख देखें।"
          )}
        </p>
        <div aria-label="Filter filing calendar" className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
          {filters.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={filter === item.id}
              onClick={() => {
                setFilter(item.id);
                setSelected(undefined);
              }}
              className={`border-b-2 pb-2 text-sm font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-800 ${
                filter === item.id
                  ? "border-brand-800 text-brand-900"
                  : "border-transparent text-muted hover:text-brand-900"
              }`}
            >
              {isHi ? item.hi : item.en}
            </button>
          ))}
        </div>
        <p className="mt-8 max-w-sm text-xs leading-relaxed text-muted">
          {t(
            "These are standard monthly and quarterly dates. Extensions or your filing plan may shift your date—check with us before filing.",
            "ये सामान्य मासिक और तिमाही तारीखें हैं। सरकारी बदलाव या आपकी स्कीम के अनुसार तारीख बदल सकती है—फाइलिंग से पहले हमसे कन्फर्म करें।"
          )}
        </p>
        <Link href="/contact" className="mt-6 inline-block border-b border-brand-900 pb-1 text-sm font-semibold text-brand-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-800">
          {t("Check my due dates", "अपनी तारीख कन्फर्म करें")}
        </Link>
      </div>

      <div className={styles.calendar}>
        <DayPicker mode="single" month={month} onMonthChange={(next) => { setMonth(next); setSelected(undefined); }} selected={selected} onSelect={setSelected} weekStartsOn={1} fixedWeeks showOutsideDays={false} modifiers={{ deadline: dates }} modifiersClassNames={{ deadline: styles.deadline }} aria-label="Standard filing schedule calendar" />
        <p className="mt-4 flex items-center gap-2 text-xs text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-700" aria-hidden="true" />
          {t("Standard filing date", "सामान्य फाइलिंग तारीख")}
        </p>
        <div aria-live="polite" aria-atomic="true" className="mt-6 min-h-40 border-t border-border pt-6">
          <p className="mb-4 text-sm font-medium text-muted">{dateLabel}</p>
          {visible.length ? (
            <ul className="space-y-5">
              {visible.map((item) => (
                <li key={item.title} className="flex gap-5">
                  <span className="w-7 shrink-0 text-2xl font-semibold tabular-nums tracking-tight text-brand-900">{item.day}</span>
                  <div>
                    <h3 className="text-base font-semibold text-foreground">{isHi ? item.hiTitle : item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{isHi ? item.hiDescription : item.description}</p>
                    <a href={item.source} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-xs text-brand-800 underline underline-offset-4">
                      {t("Official guide", "सरकारी जानकारी")}
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm leading-relaxed text-muted">
              {t(
                `No standard dates listed for ${selected ? "this day" : "this month"}. Your own deadlines may still apply.`,
                `${selected ? "इस दिन" : "इस महीने"} के लिए कोई सामान्य तारीख दर्ज नहीं है। आपकी व्यक्तिगत तारीख अलग हो सकती है।`
              )}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
