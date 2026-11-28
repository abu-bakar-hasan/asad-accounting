"use client";

import { Container } from "@/components/layout/container";
import { useLanguage } from "@/lib/i18n";
import { googleBusinessProfile } from "../data/google-reviews";

function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-8.97Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

function Stars({ count, size = "md" }: { count: number; size?: "sm" | "md" }) {
  const cls = size === "sm" ? "h-3.5 w-3.5" : "h-4.5 w-4.5";
  return (
    <span
      className="inline-flex items-center gap-0.5 text-[#E59819]"
      aria-label={`${count} out of 5 stars`}
    >
      {Array.from({ length: count }).map((_, idx) => (
        <svg key={idx} viewBox="0 0 20 20" className={`${cls} fill-current`} aria-hidden="true">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.955a1 1 0 0 0 .95.69h4.158c.969 0 1.371 1.24.588 1.81l-3.364 2.444a1 1 0 0 0-.364 1.118l1.286 3.955c.3.921-.755 1.688-1.539 1.118l-3.364-2.444a1 1 0 0 0-1.176 0l-3.364 2.444c-.784.57-1.838-.197-1.539-1.118l1.286-3.955a1 1 0 0 0-.364-1.118L2.07 9.382c-.783-.57-.38-1.81.588-1.81h4.158a1 1 0 0 0 .95-.69l1.283-3.955Z" />
        </svg>
      ))}
    </span>
  );
}

export function GoogleReviewsSection() {
  const { lang, t } = useLanguage();
  const isHi = lang === "hi";
  const { rating, totalReviews, breakdown, highlightTags, reviews, profileUrl } =
    googleBusinessProfile;

  return (
    <section aria-labelledby="google-reviews-heading" className="bg-background py-16 sm:py-24">
      <Container>
        <div className="rounded-[28px] border border-border/80 bg-surface px-5 py-10 sm:rounded-[40px] sm:px-10 sm:py-16 lg:px-14">
          {/* Visual Rating Overview */}
          <div className="grid grid-cols-1 items-center gap-10 border-b border-border pb-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-muted">
                <GoogleMark />
                <span>
                  {t("Google Business Profile · Pakur", "Google बिज़नेस प्रोफ़ाइल · पाकुड़")}
                </span>
              </div>

              <div className="mt-5 flex items-baseline gap-4">
                <span
                  id="google-reviews-heading"
                  className="text-6xl font-semibold tracking-tight tabular-nums text-foreground sm:text-7xl"
                >
                  {rating.toFixed(1)}
                </span>
                <div className="space-y-1">
                  <Stars count={5} />
                  <p className="text-sm font-medium text-muted">
                    {t(
                      `Based on ${totalReviews} Google reviews`,
                      `${totalReviews} Google रिव्यू पर आधारित`
                    )}
                  </p>
                </div>
              </div>

              <a
                href={profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-block border-b border-brand-900 pb-1 text-sm font-semibold text-brand-900 transition-colors hover:text-brand-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-800"
              >
                {t("Read reviews on Google", "Google पर सभी रिव्यू पढ़ें")}
              </a>
            </div>

            {/* Visual Star Distribution + Client Tags */}
            <div className="space-y-6">
              <div className="space-y-2.5" aria-label="Google rating breakdown">
                {breakdown.map((row) => {
                  const pct = totalReviews > 0 ? Math.round((row.count / totalReviews) * 100) : 0;
                  return (
                    <div key={row.stars} className="grid grid-cols-[24px_1fr_24px] items-center gap-3 text-xs">
                      <span className="font-semibold tabular-nums text-muted">{row.stars}★</span>
                      <div className="h-2 overflow-hidden rounded-full bg-sage-100">
                        <div
                          className="h-full rounded-full bg-brand-900"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="text-right font-medium tabular-nums text-muted">
                        {row.count}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-wrap gap-2">
                {highlightTags.map((tag) => (
                  <span
                    key={tag.en}
                    className="rounded-full border border-sage-200 bg-sage-50 px-3 py-1 text-xs font-medium text-brand-900"
                  >
                    {isHi ? tag.hi : tag.en}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Client Review Cards */}
          <div className="grid grid-cols-1 gap-5 pt-10 sm:gap-6 md:grid-cols-3">
            {reviews.map((review) => {
              const highlight = isHi ? review.hiHighlights?.[0] : review.highlights?.[0];
              const badge = isHi ? review.hiBadge : review.badge;
              const relativeTime = isHi ? review.hiRelativeTime : review.relativeTime;
              return (
                <article
                  key={review.id}
                  className="flex flex-col justify-between gap-6 rounded-2xl border border-border bg-background p-6"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <Stars count={review.rating} size="sm" />
                      {highlight && (
                        <span className="rounded-full bg-sage-100 px-2.5 py-0.5 text-[11px] font-medium text-brand-900">
                          {highlight}
                        </span>
                      )}
                    </div>

                    <p className="text-base font-medium leading-relaxed text-foreground">
                      &ldquo;{review.text}&rdquo;
                    </p>
                  </div>

                  <div className="flex items-center gap-3 border-t border-border/80 pt-4">
                    <div
                      aria-hidden="true"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sage-200/80 text-xs font-semibold text-brand-950"
                    >
                      {review.initials}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-foreground">
                        {review.author}
                      </p>
                      <p className="truncate text-xs text-muted">
                        {badge ? `${badge} · ` : ""}
                        {relativeTime}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
