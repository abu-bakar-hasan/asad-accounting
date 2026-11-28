"use client";

import Link from "next/link";
import { business } from "@/config/business";
import { navigationConfig } from "@/config/navigation";
import { useLanguage } from "@/lib/i18n";
import { AsadLogo } from "./logo";
import { Container } from "./container";

const linkStyle = "inline-block py-1 text-muted transition-colors hover:text-brand-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-800";

export function Footer() {
  const { lang, setLanguage, t } = useLanguage();

  return (
    <footer className="mx-2 mt-6 overflow-hidden rounded-t-[2rem] bg-gradient-to-b from-sage-100 to-sage-200 pt-10 text-sm sm:mx-4 sm:rounded-t-[3rem] sm:pt-16 lg:pt-20">
      <Container>
        <div className="relative z-10 rounded-[1.5rem] border border-sage-300/80 bg-sage-50 px-6 py-8 shadow-[0_18px_45px_-24px_rgba(16,45,32,0.22)] sm:px-10 sm:py-10">
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-[1.5fr_1.1fr_1fr_1fr] lg:gap-10">
            <div className="col-span-2 lg:col-span-1">
              <Link href="/" className="inline-block rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-800">
                <AsadLogo className="h-auto w-[220px] max-w-full" />
              </Link>
              <p className="mt-5 max-w-[260px] text-sm leading-relaxed text-muted">
                {t(
                  "Clean books. On-time returns. Direct help for your business.",
                  "साफ़ हिसाब। समय पर रिटर्न। आपके बिज़नेस के लिए सीधी मदद।"
                )}
              </p>
              <p className="mt-3 text-xs text-muted">
                {t(
                  `${business.address.city}, ${business.address.state}`,
                  `${business.address.hiCity}, ${business.address.hiState}`
                )}
              </p>
              <div className="mt-4 inline-flex items-center gap-2 text-xs text-muted">
                <button
                  type="button"
                  onClick={() => setLanguage("en")}
                  className={`cursor-pointer ${lang === "en" ? "font-semibold text-brand-900 underline underline-offset-4" : "hover:text-foreground"}`}
                >
                  English
                </button>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => setLanguage("hi")}
                  className={`cursor-pointer ${lang === "hi" ? "font-semibold text-brand-900 underline underline-offset-4" : "hover:text-foreground"}`}
                >
                  हिन्दी
                </button>
              </div>
            </div>

            <nav aria-label="Footer services">
              <h2 className="mb-4 text-sm font-semibold text-brand-900">
                {t("Services", "सेवाएं")}
              </h2>
              <ul className="space-y-1 text-xs leading-relaxed">
                {navigationConfig.footerNav.services.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={linkStyle}>
                      {lang === "hi" ? item.hiTitle : item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Footer company">
              <h2 className="mb-4 text-sm font-semibold text-brand-900">
                {t("Firm", "संस्थान")}
              </h2>
              <ul className="space-y-1 text-xs leading-relaxed">
                {navigationConfig.footerNav.company.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={linkStyle}>
                      {lang === "hi" ? item.hiTitle : item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="col-span-2 lg:col-span-1">
              <h2 className="mb-4 text-sm font-semibold text-brand-900">
                {t("Visit or call", "ऑफिस या कॉल")}
              </h2>
              <div className="space-y-4 text-xs leading-relaxed text-muted">
                <p>{t(business.address.primary, business.address.hiPrimary)}</p>
                <p>{t(business.address.alternative, business.address.hiAlternative)}</p>
                <a href={`tel:${business.phone}`} className={`${linkStyle} font-medium`}>{business.displayPhone}</a>
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-sage-300/70 pt-5 sm:mt-10">
            <div className="flex flex-col gap-4 text-[11px] text-muted sm:flex-row sm:items-center sm:justify-between">
              <p>
                © 2026 {t(business.name, business.hiName)}.{" "}
                {t("All rights reserved.", "सर्वाधिकार सुरक्षित।")}
              </p>
              <nav aria-label="Legal" className="flex flex-wrap gap-x-5 gap-y-2">
                {navigationConfig.footerNav.legal.map((item) => (
                  <Link key={item.href} href={item.href} className={`${linkStyle} underline decoration-border underline-offset-4`}>
                    {lang === "hi" ? item.hiTitle : item.title}
                  </Link>
                ))}
              </nav>
            </div>
            <p className="mt-4 max-w-3xl text-[10px] leading-relaxed text-muted">
              {t(business.disclaimer, business.hiDisclaimer)}
            </p>
          </div>
        </div>

        <div aria-hidden="true" className="pointer-events-none -mb-[4%] mt-4 select-none sm:mt-6">
          <svg viewBox="0 0 1000 265" className="block w-full fill-brand-900/[0.14]" focusable="false">
            <text x="500" y="270" textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontWeight="700" fontSize="350" letterSpacing="-18">ASAD</text>
          </svg>
        </div>
      </Container>
    </footer>
  );
}
