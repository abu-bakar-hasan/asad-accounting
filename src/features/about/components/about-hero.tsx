"use client";

import Image from "next/image";
import { Container } from "@/components/layout/container";
import { business } from "@/config/business";
import { useLanguage } from "@/lib/i18n";
import { googleBusinessProfile } from "../data/google-reviews";

function StarRow() {
  return (
    <span className="inline-flex items-center gap-0.5 text-[#E59819]" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" className="h-3.5 w-3.5 fill-current">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.955a1 1 0 0 0 .95.69h4.158c.969 0 1.371 1.24.588 1.81l-3.364 2.444a1 1 0 0 0-.364 1.118l1.286 3.955c.3.921-.755 1.688-1.539 1.118l-3.364-2.444a1 1 0 0 0-1.176 0l-3.364 2.444c-.784.57-1.838-.197-1.539-1.118l1.286-3.955a1 1 0 0 0-.364-1.118L2.07 9.382c-.783-.57-.38-1.81.588-1.81h4.158a1 1 0 0 0 .95-.69l1.283-3.955Z" />
        </svg>
      ))}
    </span>
  );
}

export function AboutHero() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-background py-14 sm:py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 -top-56 h-96 w-[640px] rounded-[50%] bg-sage-100/70 rotate-12"
      />

      <Container className="relative grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div className="max-w-xl">
          <a
            href={googleBusinessProfile.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-medium text-foreground shadow-xs transition-colors hover:border-sage-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-800"
          >
            <StarRow />
            <span className="font-semibold tabular-nums">
              {googleBusinessProfile.rating.toFixed(1)}
            </span>
            <span className="text-muted">
              · {googleBusinessProfile.totalReviews}{" "}
              {t("Google reviews", "Google रिव्यू")}
            </span>
          </a>

          <h1 className="mt-6 text-4xl font-semibold leading-[1.1] tracking-[-0.045em] text-foreground sm:text-5xl lg:text-[3.5rem]">
            {t("Your business.", "आपका बिज़नेस।")}
            <span className="block text-brand-800">
              {t("Handled personally.", "हमारी सीधी ज़िम्मेदारी।")}
            </span>
          </h1>

          <p className="mt-5 max-w-md text-base leading-relaxed text-muted sm:text-lg">
            {t(
              `Led by ${business.proprietor} (${business.qualification})—clean accounts, tax filing, and registrations in Pakur.`,
              `${business.hiProprietor} (${business.qualification}) के मार्गदर्शन में—पाकुड़ में साफ़ हिसाब, टैक्स और रजिस्ट्रेशन।`
            )}
          </p>

          <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-border pt-6">
            <div>
              <dt className="text-[11px] font-medium uppercase tracking-wider text-muted">
                {t("Proprietor", "संस्थापक")}
              </dt>
              <dd className="mt-1 text-sm font-semibold text-foreground sm:text-base">
                {business.qualification}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-medium uppercase tracking-wider text-muted">
                {t("Services", "सेवाएं")}
              </dt>
              <dd className="mt-1 text-sm font-semibold text-foreground sm:text-base">
                {t("6 Areas", "6 विभाग")}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-medium uppercase tracking-wider text-muted">
                {t("Location", "स्थान")}
              </dt>
              <dd className="mt-1 text-sm font-semibold text-foreground sm:text-base">
                {t(
                  `${business.address.city}, ${business.address.state}`,
                  `${business.address.hiCity}, ${business.address.hiState}`
                )}
              </dd>
            </div>
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-[460px] lg:ml-auto lg:mr-0">
          <div className="relative overflow-hidden rounded-[28px] border border-sage-200/80 bg-sage-100 shadow-[0_20px_50px_-24px_rgba(16,45,32,0.28)]">
            <Image
              src="/images/asad-owner.webp"
              alt={`${business.proprietor}, proprietor of ${business.name}`}
              width={1000}
              height={1250}
              loading="eager"
              fetchPriority="high"
              sizes="(max-width: 767px) calc(100vw - 32px), (max-width: 1023px) 45vw, 460px"
              className="aspect-[4/5] w-full object-cover"
            />

            <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-border/90 bg-surface/95 px-4 py-3 backdrop-blur-md shadow-md sm:inset-x-5 sm:bottom-5">
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-foreground">
                    {t(business.proprietor, business.hiProprietor)}
                  </p>
                  <p className="truncate text-xs text-muted">
                    {business.qualification} ·{" "}
                    {t(googleBusinessProfile.category, googleBusinessProfile.hiCategory)}
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-sage-100 px-2.5 py-1 text-[11px] font-semibold text-brand-900">
                  {t("Pakur", "पाकुड़")}
                </span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
