"use client";

import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { business } from "@/config/business";
import { useLanguage } from "@/lib/i18n";

export function AboutPreview() {
  const { t } = useLanguage();

  return (
    <section aria-labelledby="about-preview-heading" className="bg-surface py-16 sm:py-24 lg:py-28">
      <Container className="grid items-center gap-10 md:grid-cols-2 md:gap-12 lg:gap-24">
        <div className="relative mx-auto w-full max-w-[480px] overflow-hidden rounded-2xl bg-sage-100 md:mx-0">
          <Image
            src="/images/asad-owner.webp"
            alt={`${business.proprietor}, proprietor of ${business.name}`}
            width={1000}
            height={1250}
            sizes="(max-width: 767px) calc(100vw - 32px), (max-width: 1023px) 45vw, 480px"
            className="aspect-[4/5] w-full object-cover"
          />
        </div>

        <div className="max-w-lg">
          <h2 id="about-preview-heading" className="text-4xl font-semibold leading-[1.12] tracking-[-0.045em] text-foreground sm:text-5xl lg:text-[3.5rem]">
            {t("Your business.", "आपका बिज़नेस।")}
            <br />
            <span className="text-brand-800">
              {t("Handled personally.", "हमारी सीधी ज़िम्मेदारी।")}
            </span>
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-muted sm:text-lg">
            {t(
              "Clean books, on-time returns, and plain advice—right here in Pakur.",
              "साफ़ हिसाब, समय पर रिटर्न और आसान सलाह—पाकुड़ में आपके साथ।"
            )}
          </p>

          <div className="mt-9 sm:mt-12">
            <p className="text-2xl font-semibold tracking-tight text-foreground">
              {t(business.proprietor, business.hiProprietor)}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {t(
                `Proprietor, ${business.name}`,
                `संस्थापक, ${business.hiName}`
              )}
              <br />
              {business.qualification}
            </p>
          </div>

          <Link
            href="/about"
            className="mt-8 inline-block border-b border-brand-900 pb-1.5 text-base font-semibold text-brand-900 transition-colors hover:text-brand-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-800"
          >
            {t("Meet Md Asad Ansari", "मो. असद अंसारी के बारे में")}
          </Link>
        </div>
      </Container>
    </section>
  );
}
