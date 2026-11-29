import { business } from "@/config/business";

export interface GoogleReview {
  id: string;
  author: string;
  initials: string;
  badge?: string;
  hiBadge?: string;
  rating: number;
  relativeTime: string;
  hiRelativeTime: string;
  text: string;
  highlights?: string[];
  hiHighlights?: string[];
}

export interface RatingBreakdownItem {
  stars: 5 | 4 | 3 | 2 | 1;
  count: number;
}

export const googleBusinessProfile = {
  name: "ASAD ACCOUNTING & TAX SOLUTION",
  category: business.category,
  hiCategory: business.hiCategory,
  locationLabel: "Pakur, Jharkhand",
  hiLocationLabel: "पाकुड़, झारखंड",
  profileUrl: business.googleBusinessProfileUrl,
  mapsUrl: business.googleMapsUrl,
  kgmid: business.kgmid,
  cid: business.cid,
  coordinates: business.geo,
  rating: 5.0,
  totalReviews: 6,
  hoursSummary: business.hours.summary,
  hiHoursSummary: business.hours.hiSummary,
  closedDay: business.hours.closedDay,
  hiClosedDay: business.hours.hiClosedDay,
  breakdown: [
    { stars: 5, count: 6 },
    { stars: 4, count: 0 },
    { stars: 3, count: 0 },
    { stars: 2, count: 0 },
    { stars: 1, count: 0 },
  ] satisfies RatingBreakdownItem[],
  highlightTags: [
    { en: "Clear communication", hi: "साफ़ बातचीत" },
    { en: "Reasonable price", hi: "सही फीस" },
    { en: "Friendly environment", hi: "अच्छा व्यवहार" },
  ],
  reviews: [
    {
      id: "tabrej-ansari",
      author: "Md Tabrej Ansari",
      initials: "MT",
      badge: "Local Guide",
      hiBadge: "लोकल गाइड",
      rating: 5,
      relativeTime: "2 months ago",
      hiRelativeTime: "2 महीने पहले",
      text: "Good experience, Friendly environment and excellent work",
      highlights: ["Reasonable price"],
      hiHighlights: ["सही फीस"],
    },
    {
      id: "abu-bakar",
      author: "Abu Bakar",
      initials: "AB",
      rating: 5,
      relativeTime: "2 months ago",
      hiRelativeTime: "2 महीने पहले",
      text: "Excellent service and easy to deal, clear communication.",
      highlights: ["Reasonable price"],
      hiHighlights: ["सही फीस"],
    },
    {
      id: "riyaz-ashrafi",
      author: "Md.Riyaz Ashrafi",
      initials: "MR",
      rating: 5,
      relativeTime: "2 months ago",
      hiRelativeTime: "2 महीने पहले",
      text: "Excellent service and good communication skills",
    },
  ] satisfies GoogleReview[],
};
