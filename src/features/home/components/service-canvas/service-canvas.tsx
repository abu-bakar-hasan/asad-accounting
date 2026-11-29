"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/lib/i18n";
import { GstGraph } from "./graphics/gst-graph";
import { TaxDonut } from "./graphics/tax-donut";
import { AccountingLedger } from "./graphics/accounting-ledger";
import { RegistrationShapes } from "./graphics/registration-shapes";
import { TenderDocument } from "./graphics/tender-document";
import styles from "./service-canvas.module.css";

export function ServiceCanvas() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 max-w-6xl mx-auto items-stretch">
      {/* Card 1: GST Registration & Filing */}
      <Link
        href="/services/gst-registration"
        className={`${styles.dominant} md:col-span-2 lg:col-span-1 lg:row-span-2 relative rounded-3xl text-white p-7 sm:p-9 lg:p-10 flex flex-col justify-between shadow-[0_16px_40px_-8px_rgba(16,45,32,0.36)] border border-brand-900/60 min-h-[380px] sm:min-h-[420px] lg:min-h-[470px]`}
      >
        <div>
          <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-[1.18]">
            {isHi ? (
              <>
                GST
                <br />
                रजिस्ट्रेशन
                <br />
                और फाइलिंग
              </>
            ) : (
              <>
                GST
                <br />
                Registration
                <br />
                &amp; Filing
              </>
            )}
          </h3>
        </div>

        <div className="w-full mt-6">
          <GstGraph />
        </div>
      </Link>

      {/* Card 2: Income Tax Return */}
      <Link
        href="/services/itr-filing"
        className={`${styles.card} ${styles.tax} col-span-1 rounded-3xl p-6 sm:p-8 flex items-center justify-between gap-4 min-h-[195px] sm:min-h-[215px]`}
      >
        <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground leading-snug">
          {isHi ? (
            <>
              इनकम टैक्स
              <br />
              रिटर्न (ITR)
            </>
          ) : (
            <>
              Income
              <br />
              Tax Return
            </>
          )}
        </h3>
        <TaxDonut />
      </Link>

      {/* Card 3: Business Registration */}
      <Link
        href="/services/company-incorporation"
        className={`${styles.card} ${styles.registration} col-span-1 rounded-3xl p-6 sm:p-8 flex items-center justify-between gap-4 min-h-[195px] sm:min-h-[215px]`}
      >
        <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground leading-snug">
          {isHi ? (
            <>
              बिज़नेस
              <br />
              रजिस्ट्रेशन
            </>
          ) : (
            <>
              Business
              <br />
              Setup
            </>
          )}
        </h3>
        <RegistrationShapes />
      </Link>

      {/* Card 4: Accounting & Bookkeeping */}
      <Link
        href="/services/accounting-bookkeeping"
        className={`${styles.card} ${styles.accounting} col-span-1 rounded-3xl p-6 sm:p-8 flex items-center justify-between gap-4 min-h-[195px] sm:min-h-[215px]`}
      >
        <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground leading-snug">
          {isHi ? (
            <>
              अकाउंटिंग
              <br />
              और बही-खाता
            </>
          ) : (
            <>
              Accounting &amp;
              <br />
              Bookkeeping
            </>
          )}
        </h3>
        <AccountingLedger />
      </Link>

      {/* Card 5: Tender Filing & DSC */}
      <Link
        href="/services/tender-filing"
        className={`${styles.card} ${styles.tender} col-span-1 rounded-3xl p-6 sm:p-8 flex items-center justify-between gap-4 min-h-[195px] sm:min-h-[215px]`}
      >
        <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground leading-snug">
          {isHi ? (
            <>
              ई-टेंडर
              <br />
              और DSC
            </>
          ) : (
            <>
              Tender
              <br />
              Filing &amp; DSC
            </>
          )}
        </h3>
        <TenderDocument />
      </Link>
    </div>
  );
}
