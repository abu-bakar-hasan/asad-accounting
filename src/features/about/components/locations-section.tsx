"use client";

import Link from "next/link";
import { Container } from "@/components/layout/container";
import { business } from "@/config/business";
import { localAreas } from "@/config/local-areas";
import { useLanguage } from "@/lib/i18n";
import { googleBusinessProfile } from "../data/google-reviews";

export function LocationsSection() {
  const { t } = useLanguage();

  return (
    <section aria-labelledby="locations-heading" className="bg-surface py-16 sm:py-24">
      <Container className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="space-y-8 lg:col-span-5">
          <div>
            <div aria-hidden="true" className="mb-4 h-1 w-12 rounded-full bg-brand-800" />
            <h2
              id="locations-heading"
              className="text-3xl font-semibold leading-[1.14] tracking-[-0.045em] text-foreground sm:text-4xl lg:text-5xl"
            >
              {t("Visit in Pakur.", "पाकुड़ ऑफिस में मिलें।")}
            </h2>
          </div>

          <dl className="divide-y divide-border border-y border-border">
            <div className="py-4">
              <dt className="text-[11px] font-medium uppercase tracking-wider text-muted">
                {t("Bus Stand Office", "बस स्टैंड ऑफिस")}
              </dt>
              <dd className="mt-1 text-sm font-medium text-foreground">
                {t(business.address.primary, business.address.hiPrimary)}
              </dd>
            </div>
            <div className="py-4">
              <dt className="text-[11px] font-medium uppercase tracking-wider text-muted">
                {t("Harindanga Bazar Office", "हरिणडांगा बाज़ार ऑफिस")}
              </dt>
              <dd className="mt-1 text-sm font-medium text-foreground">
                {t(business.address.alternative, business.address.hiAlternative)}
              </dd>
            </div>
            <div className="py-4">
              <dt className="text-[11px] font-medium uppercase tracking-wider text-muted">
                {t("Hours", "खुलने का समय")}
              </dt>
              <dd className="mt-1 text-sm font-medium text-foreground">
                {t(googleBusinessProfile.hoursSummary, googleBusinessProfile.hiHoursSummary)} ·{" "}
                <span className="text-muted">
                  {t(googleBusinessProfile.closedDay, googleBusinessProfile.hiClosedDay)}
                </span>
              </dd>
            </div>
          </dl>

          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-brand-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-800"
            >
              {t("Book a Visit", "मुलाकात तय करें")}
            </Link>
            <a
              href={`tel:${business.phone}`}
              className="border-b border-brand-900 pb-1 text-sm font-semibold text-brand-900 transition-colors hover:text-brand-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-800"
            >
              {business.displayPhone}
            </a>
          </div>

          <div className="space-y-3 border-t border-border pt-6">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                {t("Nearby towns we serve", "आसपास के सेवा क्षेत्र")}
              </p>
              <Link
                href="/areas"
                className="text-xs font-semibold text-brand-900 hover:text-brand-700 underline underline-offset-4"
              >
                {t("All 13 areas", "सभी 13 क्षेत्र")}
              </Link>
            </div>
            <div className="flex flex-wrap gap-2">
              {localAreas.slice(0, 8).map((area) => (
                <Link
                  key={area.slug}
                  href={`/areas/${area.slug}`}
                  className="rounded-full border border-sage-200 bg-sage-50 px-3 py-1 text-xs font-medium text-brand-900 transition-colors hover:border-brand-700 hover:bg-sage-100"
                >
                  {t(area.name, area.hiName)}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Custom Pakur Visual Map Card */}
        <div className="lg:col-span-7">
          <div className="rounded-[28px] border border-sage-200 bg-sage-50 p-4 sm:p-5">
            <div className="overflow-hidden rounded-[20px] border border-sage-200/80 bg-[#F4F7F0]">
              <svg
                viewBox="0 0 640 380"
                className="block h-auto w-full"
                role="img"
                aria-label="Stylized map of Pakur showing Bus Stand and Harindanga Bazar office locations"
              >
                <rect width="640" height="380" fill="#F4F7F0" />
                <rect x="44" y="42" width="150" height="105" rx="18" fill="#E8F0E2" />
                <rect x="420" y="218" width="175" height="122" rx="22" fill="#E8F0E2" />
                <circle cx="325" cy="186" r="142" fill="#EDF4E9" fillOpacity="0.65" />

                <path
                  d="M0 148 Q 180 128, 340 164 T 640 142"
                  stroke="#FFFFFF"
                  strokeWidth="16"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M0 148 Q 180 128, 340 164 T 640 142"
                  stroke="#DCE9D8"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                  fill="none"
                />
                <path
                  d="M214 0 C 228 115, 252 245, 286 380"
                  stroke="#FFFFFF"
                  strokeWidth="14"
                  fill="none"
                />
                <path
                  d="M412 0 C 396 140, 384 250, 368 380"
                  stroke="#FFFFFF"
                  strokeWidth="12"
                  fill="none"
                />
                <path
                  d="M40 284 Q 250 248, 560 288"
                  stroke="#FFFFFF"
                  strokeWidth="12"
                  strokeLinecap="round"
                  fill="none"
                />

                <path
                  d="M110 24 Q 154 166, 178 356"
                  stroke="#A5BCA5"
                  strokeWidth="2"
                  strokeDasharray="4 6"
                  fill="none"
                />

                <g transform="translate(132 108)">
                  <rect width="128" height="28" rx="14" fill="#FFFFFF" stroke="#DCE9D8" />
                  <circle cx="16" cy="14" r="4" fill="#829A86" />
                  <text
                    x="27"
                    y="18"
                    fontSize="11"
                    fontWeight="600"
                    fill="#69736C"
                  >
                    Pakur Station
                  </text>
                </g>

                <g transform="translate(300 154)">
                  <circle cx="0" cy="0" r="24" fill="#17452D" fillOpacity="0.12" />
                  <circle cx="0" cy="0" r="10" fill="#17452D" stroke="#FFFFFF" strokeWidth="3" />
                  <g transform="translate(18 -20)">
                    <rect width="176" height="42" rx="12" fill="#17452D" />
                    <text x="14" y="18" fontSize="12" fontWeight="700" fill="#FFFFFF">
                      Shop No. 14, Bus Stand
                    </text>
                    <text x="14" y="33" fontSize="10" fill="#DCE9D8">
                      Primary Office · Pakur
                    </text>
                  </g>
                </g>

                <g transform="translate(384 260)">
                  <circle cx="0" cy="0" r="18" fill="#287A45" fillOpacity="0.14" />
                  <circle cx="0" cy="0" r="8" fill="#287A45" stroke="#FFFFFF" strokeWidth="2.5" />
                  <g transform="translate(-174 -16)">
                    <rect width="158" height="38" rx="11" fill="#FFFFFF" stroke="#C5D9C2" />
                    <text x="13" y="16" fontSize="11.5" fontWeight="600" fill="#242927">
                      Harindanga Bazar
                    </text>
                    <text x="13" y="30" fontSize="10" fill="#69736C">
                      Pakur · 816107
                    </text>
                  </g>
                </g>

                <g transform="translate(490 128)">
                  <rect width="66" height="24" rx="12" fill="#FFFFFF" stroke="#DCE9D8" />
                  <text x="13" y="16" fontSize="10" fontWeight="600" fill="#69736C">
                    NH-133A
                  </text>
                </g>
              </svg>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-2">
              <span className="text-xs font-medium text-muted">
                {t(
                  `${business.address.city}, ${business.address.state} – ${business.address.postalCode}`,
                  `${business.address.hiCity}, ${business.address.hiState} – ${business.address.postalCode}`
                )}
              </span>
              <a
                href={googleBusinessProfile.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border-b border-brand-900 pb-0.5 text-xs font-semibold text-brand-900 transition-colors hover:text-brand-700"
              >
                {t("Open Google Profile", "Google प्रोफ़ाइल खोलें")}
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
