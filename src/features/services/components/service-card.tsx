"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperInstance } from "swiper/types";
import "swiper/css";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft02Icon, ArrowRight02Icon } from "@hugeicons/core-free-icons";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/lib/i18n";
import type { Service } from "../types/service";
import { getServiceIcon } from "./service-row";

const CARD_PALETTES = [
  {
    panelBg: "bg-[#F5F2FA]",
    iconBg: "bg-[#EAE3F7] text-[#43326B]",
  },
  {
    panelBg: "bg-[#FCF5EA]",
    iconBg: "bg-[#F4E6CC] text-[#6B4B19]",
  },
  {
    panelBg: "bg-[#EFF6EC]",
    iconBg: "bg-[#DFECDA] text-brand-900",
  },
  {
    panelBg: "bg-[#F8F7E8]",
    iconBg: "bg-[#EBE8C4] text-[#4A4918]",
  },
  {
    panelBg: "bg-[#F1F5FC]",
    iconBg: "bg-[#DFE8F6] text-[#1F3A60]",
  },
  {
    panelBg: "bg-[#FAF2F1]",
    iconBg: "bg-[#F2DFDC] text-[#6E342D]",
  },
] as const;

const SLIDE_LABELS = [
  { en: "Title", hi: "सेवा" },
  { en: "Summary", hi: "सारांश" },
  { en: "Benefits", hi: "फायदे" },
  { en: "Papers", hi: "कागज़ात" },
] as const;

interface ServiceCardProps {
  service: Service;
  categoryName?: string;
  categoryDescription?: string;
  hiCategoryName?: string;
  hiCategoryDescription?: string;
  toneIndex?: number;
}

export function ServiceCard({
  service,
  categoryName = "Service",
  categoryDescription,
  hiCategoryName,
  hiCategoryDescription,
  toneIndex = 0,
}: ServiceCardProps) {
  const { lang, t } = useLanguage();
  const [activeSlide, setActiveSlide] = useState(0);
  const swiperRef = useRef<SwiperInstance | null>(null);
  const palette = CARD_PALETTES[toneIndex % CARD_PALETTES.length];
  const icon = getServiceIcon(service.slug);

  const isHi = lang === "hi";
  const content = isHi ? service.hi : service;
  const activeCatName = isHi ? (hiCategoryName ?? categoryName) : categoryName;
  const activeCatDesc = isHi ? (hiCategoryDescription ?? categoryDescription) : categoryDescription;

  const primaryLabel = content.cardLabel ?? content.title;
  const secondaryLabel = content.cardSublabel ?? activeCatName;

  return (
    <article
      className={cn(
        "group relative flex flex-col justify-between rounded-[22px] bg-surface p-1.5",
        "border border-border/90 shadow-[0_2px_14px_-2px_rgba(16,45,32,0.05),0_1px_2px_rgba(0,0,0,0.02)]",
        "transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_18px_36px_-10px_rgba(16,45,32,0.12)] hover:border-sage-300",
        "motion-reduce:transition-none motion-reduce:hover:translate-y-0"
      )}
    >
      {/* Upper Tinted Swiper Panel */}
      <div
        className={cn(
          "relative flex flex-1 flex-col justify-between rounded-[16px] px-2.5 py-4 sm:px-3 sm:py-5 min-h-[214px] border border-black/[0.03]",
          palette.panelBg
        )}
      >
        {/* Carousel Row: Left Button | Swiper Slides | Right Button */}
        <div className="flex-1 flex items-center gap-1 sm:gap-1.5 min-w-0">
          <button
            type="button"
            onClick={() => swiperRef.current?.slidePrev()}
            aria-label={t(`Previous slide for ${content.title}`, `${content.title} की पिछली स्लाइड`)}
            className="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-foreground/60 hover:text-foreground hover:bg-black/[0.06] transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-brand-800"
          >
            <HugeiconsIcon icon={ArrowLeft02Icon} size={17} />
          </button>

          <div className="min-w-0 flex-1">
            <Swiper
              onSwiper={(swiper) => {
                swiperRef.current = swiper;
              }}
              onSlideChange={(swiper) => setActiveSlide(swiper.activeIndex)}
              slidesPerView={1}
              spaceBetween={16}
              speed={320}
              threshold={6}
              rewind
              grabCursor
              className="w-full"
            >
              {/* Slide 0: Clean Title */}
              <SwiperSlide>
                <div className="min-h-[132px] flex items-center px-1 py-1">
                  <Link
                    href={`/services/${service.slug}`}
                    className="block group/title rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-800"
                  >
                    <h3 className="text-[22px] sm:text-[24px] font-semibold tracking-tight text-foreground leading-[1.24] group-hover/title:text-brand-900 transition-colors">
                      {content.title}
                    </h3>
                  </Link>
                </div>
              </SwiperSlide>

              {/* Slide 1: Summary */}
              <SwiperSlide>
                <div className="min-h-[132px] flex items-center px-1 py-1">
                  <div className="space-y-1.5">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-muted block">
                      {t("Summary", "सारांश")}
                    </span>
                    <p className="text-[13.5px] font-medium text-foreground/90 leading-relaxed line-clamp-4">
                      {content.shortDescription}
                    </p>
                  </div>
                </div>
              </SwiperSlide>

              {/* Slide 2: Benefits / Scope */}
              <SwiperSlide>
                <div className="min-h-[132px] flex items-center px-1 py-1">
                  <div className="space-y-1.5">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-muted block">
                      {content.benefits?.length
                        ? t("How it helps", "मुख्य फायदे")
                        : t("What we do", "हम क्या करते हैं")}
                    </span>
                    {content.benefits && content.benefits.length > 0 ? (
                      <ul className="space-y-1.5 text-[12.5px] font-medium text-foreground/90 leading-snug">
                        {content.benefits.slice(0, 2).map((benefit, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span
                              className="mt-1.5 h-1.5 w-1.5 rounded-full bg-brand-800 shrink-0"
                              aria-hidden="true"
                            />
                            <span className="line-clamp-2">{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-[13px] font-medium text-foreground/90 leading-relaxed line-clamp-4">
                        {content.description}
                      </p>
                    )}
                  </div>
                </div>
              </SwiperSlide>

              {/* Slide 3: Papers Needed / Category */}
              <SwiperSlide>
                <div className="min-h-[132px] flex items-center px-1 py-1">
                  <div className="space-y-1.5">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-muted block">
                      {content.documents?.length
                        ? t("Papers needed", "ज़रूरी कागज़")
                        : t("Practice area", "विभाग")}
                    </span>
                    {content.documents && content.documents.length > 0 ? (
                      <ul className="space-y-1.5 text-[12.5px] font-medium text-foreground/90 leading-snug">
                        {content.documents.slice(0, 2).map((doc, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span
                              className="mt-1.5 h-1.5 w-1.5 rounded-full bg-brand-800 shrink-0"
                              aria-hidden="true"
                            />
                            <span className="line-clamp-2">{doc}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-[13px] font-medium text-foreground/90 leading-relaxed line-clamp-4">
                        {activeCatDesc || content.description}
                      </p>
                    )}
                  </div>
                </div>
              </SwiperSlide>
            </Swiper>
          </div>

          <button
            type="button"
            onClick={() => swiperRef.current?.slideNext()}
            aria-label={t(`Next slide for ${content.title}`, `${content.title} की अगली स्लाइड`)}
            className="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-foreground/60 hover:text-foreground hover:bg-black/[0.06] transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-brand-800"
          >
            <HugeiconsIcon icon={ArrowRight02Icon} size={17} />
          </button>
        </div>

        {/* Bottom Centered Pagination Dots */}
        <div
          className="flex items-center justify-center gap-1 pt-1.5"
          role="group"
          aria-label={t(`Preview slides for ${content.title}`, `${content.title} स्लाइड्स`)}
        >
          {SLIDE_LABELS.map((label, idx) => {
            const isActive = activeSlide === idx;
            const slideName = isHi ? label.hi : label.en;
            return (
              <button
                key={label.en}
                type="button"
                onClick={() => swiperRef.current?.slideTo(idx)}
                aria-label={`${slideName} — ${content.title}`}
                aria-pressed={isActive}
                className="p-1 rounded-full cursor-pointer focus-visible:outline-2 focus-visible:outline-brand-800"
              >
                <span
                  className={cn(
                    "block w-1.5 h-1.5 rounded-full transition-colors duration-200",
                    isActive
                      ? "bg-foreground"
                      : "bg-foreground/25 hover:bg-foreground/45"
                  )}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom White Footer */}
      <div className="px-3.5 py-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className={cn(
              "w-9 h-9 rounded-xl flex items-center justify-center shrink-0",
              palette.iconBg
            )}
            aria-hidden="true"
          >
            <HugeiconsIcon icon={icon} size={18} />
          </div>

          <div className="min-w-0">
            <p className="text-[12.5px] font-semibold text-foreground leading-tight truncate">
              {primaryLabel}
            </p>
            <p className="text-[11px] text-muted leading-tight mt-0.5 truncate">
              {secondaryLabel}
            </p>
          </div>
        </div>

        <Link
          href={`/services/${service.slug}`}
          aria-label={t(`View details for ${content.title}`, `${content.title} की पूरी जानकारी देखें`)}
          className="shrink-0 inline-flex items-center justify-center rounded-full bg-[#161B18] hover:bg-brand-900 text-white text-xs font-semibold px-4.5 py-2 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-800"
        >
          {t("View", "देखें")}
        </Link>
      </div>
    </article>
  );
}
