"use client";

import { useState } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Call02Icon,
  Mail01Icon,
  Location01Icon,
  CheckmarkCircle01Icon,
  ArrowRight01Icon,
} from "@hugeicons/core-free-icons";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { WhatsAppButton } from "@/components/shared/whatsapp-button";
import { business } from "@/config/business";
import { useLanguage } from "@/lib/i18n";

export function ContactSection({ headingAs = "h2" }: { headingAs?: "h1" | "h2" }) {
  const [submitted, setSubmitted] = useState(false);
  const { lang, t } = useLanguage();
  const isHi = lang === "hi";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 bg-background">
      <Container className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Contact info column */}
        <div className="lg:col-span-5 space-y-6">
          <SectionHeading
            as={headingAs}
            title={t("Talk to us directly", "सीधे हमसे बात करें")}
            description={t(
              "Need a GST number, ITR filing, or daily bookkeeping? Call, message on WhatsApp, or visit us in Pakur.",
              "GST नंबर, ITR फाइलिंग या बही-खाते की ज़रूरत है? कॉल करें, WhatsApp भेजें या पाकुड़ ऑफिस आएं।"
            )}
          />

          <div className="space-y-4 pt-2" id="locations">
            <a
              href={`tel:${business.phone}`}
              className="flex items-center gap-4 p-4 rounded-xl bg-surface border border-border hover:border-brand-700 transition-colors group"
            >
              <div className="w-10 h-10 rounded-lg bg-sage-100 text-brand-900 flex items-center justify-center group-hover:bg-brand-900 group-hover:text-white transition-colors">
                <HugeiconsIcon icon={Call02Icon} size={20} />
              </div>
              <div>
                <span className="text-xs text-muted block">
                  {t("Phone", "फ़ोन नंबर")}
                </span>
                <span className="text-sm font-semibold text-foreground">
                  {business.displayPhone}
                </span>
              </div>
            </a>

            <a
              href={`mailto:${business.email}`}
              className="flex items-center gap-4 p-4 rounded-xl bg-surface border border-border hover:border-brand-700 transition-colors group"
            >
              <div className="w-10 h-10 rounded-lg bg-sage-100 text-brand-900 flex items-center justify-center group-hover:bg-brand-900 group-hover:text-white transition-colors">
                <HugeiconsIcon icon={Mail01Icon} size={20} />
              </div>
              <div>
                <span className="text-xs text-muted block">
                  {t("Email", "ईमेल")}
                </span>
                <span className="text-sm font-semibold text-foreground">
                  {business.email}
                </span>
              </div>
            </a>

            <div className="flex items-start gap-4 p-4 rounded-xl bg-surface border border-border">
              <div className="w-10 h-10 rounded-lg bg-sage-100 text-brand-900 flex items-center justify-center shrink-0">
                <HugeiconsIcon icon={Location01Icon} size={20} />
              </div>
              <div className="space-y-1">
                <span className="text-xs text-muted block">
                  {t("Offices & Hours", "ऑफिस और समय")}
                </span>
                <p className="text-sm font-semibold text-foreground">
                  {t(business.address.primary, business.address.hiPrimary)}
                </p>
                <p className="text-xs text-muted">
                  {t(business.address.alternative, business.address.hiAlternative)}
                </p>
                <p className="text-xs font-medium text-brand-900 pt-1">
                  {t(business.hours.summary, business.hours.hiSummary)} ·{" "}
                  {t(business.hours.closedDay, business.hours.hiClosedDay)}
                </p>
                <div className="flex flex-wrap gap-4 pt-1.5 text-xs font-semibold text-brand-900">
                  <a
                    href={business.googleBusinessProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 hover:text-brand-700"
                  >
                    {t("Google Profile", "Google प्रोफ़ाइल")}
                  </a>
                  <Link
                    href="/areas"
                    className="underline underline-offset-4 hover:text-brand-700"
                  >
                    {t("Nearby Towns Served", "आसपास के सेवा क्षेत्र")}
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-2">
            <WhatsAppButton className="w-full" />
          </div>
        </div>

        {/* Form column */}
        <div className="lg:col-span-7">
          <div className="bg-surface rounded-2xl p-8 border border-border shadow-xs space-y-6">
            <div className="space-y-1">
              <h3 className="text-xl font-bold text-foreground">
                {t("Request a callback", "कॉल बैक के लिए भेजें")}
              </h3>
              <p className="text-xs text-muted">
                {t(
                  "Share what you need. We will call back with the document checklist and fees.",
                  "अपनी ज़रूरत लिखें। हम आपको ज़रूरी कागज़ों की लिस्ट और फीस की जानकारी कॉल पर देंगे।"
                )}
              </p>
            </div>

            {submitted ? (
              <div className="p-8 rounded-xl bg-sage-100 text-center space-y-3">
                <HugeiconsIcon
                  icon={CheckmarkCircle01Icon}
                  size={40}
                  className="text-brand-900 mx-auto"
                />
                <h4 className="text-base font-bold text-brand-950">
                  {t("Request received", "आपका संदेश मिल गया")}
                </h4>
                <p className="text-xs text-brand-900">
                  {t(
                    "Thank you. We will call you back shortly at the number you shared.",
                    "धन्यवाद। हम जल्द ही आपके दिए गए नंबर पर कॉल करेंगे।"
                  )}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    suppressHydrationWarning
                    aria-label={t("Full Name", "पूरा नाम")}
                    placeholder={t("Your Name", "आपका नाम")}
                    className="w-full px-4 py-3 rounded-xl bg-background border border-border text-sm focus:outline-none focus:border-brand-700"
                  />
                  <input
                    type="tel"
                    required
                    suppressHydrationWarning
                    aria-label={t("Phone Number", "मोबाइल नंबर")}
                    placeholder={t("Phone Number (+91)", "मोबाइल नंबर (+91)")}
                    className="w-full px-4 py-3 rounded-xl bg-background border border-border text-sm focus:outline-none focus:border-brand-700"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <select
                    suppressHydrationWarning
                    aria-label={t("Service Needed", "किस काम में मदद चाहिए")}
                    className="w-full px-4 py-3 rounded-xl bg-background border border-border text-sm focus:outline-none focus:border-brand-700"
                  >
                    <option>{isHi ? "GST रजिस्ट्रेशन / रिटर्न फाइलिंग" : "GST Registration / Return Filing"}</option>
                    <option>{isHi ? "इनकम टैक्स रिटर्न (ITR)" : "Income Tax Return (ITR)"}</option>
                    <option>{isHi ? "अकाउंटिंग और बही-खाता" : "Accounting & Bookkeeping"}</option>
                    <option>{isHi ? "कंपनी / LLP रजिस्ट्रेशन" : "Company / LLP Registration"}</option>
                    <option>{isHi ? "NGO / ट्रस्ट 12A और 80G" : "NGO / Trust 12A & 80G"}</option>
                    <option>{isHi ? "MSME / FSSAI लाइसेंस" : "MSME / FSSAI License"}</option>
                    <option>{isHi ? "अन्य सेवाएं" : "Other Help"}</option>
                  </select>

                  <select
                    suppressHydrationWarning
                    aria-label={t("Business Type", "बिज़नेस का प्रकार")}
                    className="w-full px-4 py-3 rounded-xl bg-background border border-border text-sm focus:outline-none focus:border-brand-700"
                  >
                    <option>{isHi ? "व्यक्तिगत / नौकरीपेशा" : "Individual / Salaried"}</option>
                    <option>{isHi ? "दुकान / प्रोप्राइटरशिप" : "Shop / Proprietorship"}</option>
                    <option>{isHi ? "पार्टनरशिप फर्म / LLP" : "Partnership / LLP"}</option>
                    <option>{isHi ? "प्राइवेट लिमिटेड कंपनी" : "Private Limited Company"}</option>
                    <option>{isHi ? "NGO / ट्रस्ट / सोसाइटी" : "NGO / Trust / Society"}</option>
                  </select>
                </div>

                <textarea
                  rows={3}
                  suppressHydrationWarning
                  aria-label={t("Message or details", "संदेश या जानकारी")}
                  placeholder={t(
                    "Tell us briefly what you need...",
                    "संक्षेप में बताएं कि आपको किस काम में मदद चाहिए..."
                  )}
                  className="w-full px-4 py-3 rounded-xl bg-background border border-border text-sm focus:outline-none focus:border-brand-700 resize-none"
                ></textarea>

                <button
                  type="submit"
                  suppressHydrationWarning
                  className="w-full bg-brand-900 hover:bg-brand-800 text-white font-medium py-3.5 rounded-xl transition-colors text-sm shadow-xs flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>{t("Send request", "संदेश भेजें")}</span>
                  <HugeiconsIcon icon={ArrowRight01Icon} size={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
