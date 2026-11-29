import { ImageResponse } from "next/og";
import { business } from "@/config/business";
import { siteConfig } from "@/config/site";
import { getLocalAreaBySlug, localAreas } from "@/config/local-areas";
import { googleBusinessProfile } from "@/features/about/data/google-reviews";
import {
  getAllCategories,
  getAllServices,
  getCategoryById,
  getServiceBySlug,
} from "@/features/services/utils/get-service";

export const OG_SIZE = {
  width: 1200,
  height: 630,
} as const;

export interface OgPanelItem {
  label: string;
  value?: string;
}

export interface OgCardOptions {
  eyebrow: string;
  title: string;
  description: string;
  badge: string;
  showStar?: boolean;
  panelTitle: string;
  panelItems: OgPanelItem[];
  footerNote?: string;
  tone?: "forest" | "sage" | "cream";
}

function getHostname(url: string): string {
  try {
    return new URL(url).hostname;
  } catch {
    return "asadaccounting.com";
  }
}

export function renderBrandMarkSvg(size = 44, variant: "dark" | "light" = "light") {
  const outer = variant === "light" ? "#FFFFFF" : "#17452D";
  const inner = variant === "light" ? "#DCE9D8" : "#287A45";
  const accent = "#C58F36";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M20 4L6 34H13.5L20 19.5L26.5 34H34L20 4Z" fill={outer} />
      <path d="M20 11.5L14 25.5H26L20 11.5Z" fill={inner} />
      <circle cx="20" cy="29" r="3" fill={accent} />
    </svg>
  );
}

export function createOgCardResponse({
  eyebrow,
  title,
  description,
  badge,
  showStar = false,
  panelTitle,
  panelItems,
  footerNote,
  tone = "forest",
}: OgCardOptions) {
  const host = getHostname(siteConfig.url);
  const isDark = tone === "forest";
  const bg =
    tone === "forest"
      ? "linear-gradient(135deg, #102D20 0%, #17452D 58%, #1D6038 100%)"
      : tone === "sage"
        ? "linear-gradient(135deg, #EDF4E9 0%, #F8F9F6 60%, #DCE9D8 100%)"
        : "linear-gradient(135deg, #F8F9F6 0%, #FFFFFF 60%, #EDF4E9 100%)";

  const textPrimary = isDark ? "#FFFFFF" : "#171F1A";
  const textMuted = isDark ? "#DCE9D8" : "#4E5851";
  const cardBg = isDark ? "rgba(255, 255, 255, 0.08)" : "#FFFFFF";
  const cardBorder = isDark ? "rgba(220, 233, 216, 0.24)" : "#DCE9D8";
  const pillBg = isDark ? "rgba(255, 255, 255, 0.14)" : "#EDF4E9";
  const pillText = isDark ? "#FFFFFF" : "#17452D";
  const dividerColor = isDark ? "rgba(220, 233, 216, 0.2)" : "#E5EAE3";

  const titleSize = title.length > 42 ? 38 : title.length > 28 ? 44 : 50;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "42px 52px",
          background: bg,
          color: textPrimary,
          fontFamily: "sans-serif",
        }}
      >
        {/* Top Brand + Status Row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "50px",
                height: "50px",
                borderRadius: "14px",
                background: isDark ? "rgba(255, 255, 255, 0.12)" : "#17452D",
                border: `1px solid ${isDark ? "rgba(255, 255, 255, 0.22)" : "#102D20"}`,
              }}
            >
              {renderBrandMarkSvg(30, "light")}
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div
                style={{
                  fontSize: "20px",
                  fontWeight: 700,
                  letterSpacing: "-0.02em",
                  color: textPrimary,
                }}
              >
                {business.name}
              </div>
              <div
                style={{
                  fontSize: "14px",
                  fontWeight: 500,
                  color: textMuted,
                  marginTop: "2px",
                }}
              >
                {`${business.proprietor} · ${business.qualification} · Pakur, Jharkhand`}
              </div>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "10px 18px",
              borderRadius: "999px",
              background: pillBg,
              border: `1px solid ${cardBorder}`,
              fontSize: "15px",
              fontWeight: 600,
              color: pillText,
            }}
          >
            {showStar ? (
              <svg
                width="16"
                height="16"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M10 1.5L12.6 6.8L18.5 7.6L14.2 11.7L15.2 17.5L10 14.8L4.8 17.5L5.8 11.7L1.5 7.6L7.4 6.8L10 1.5Z"
                  fill="#E59819"
                />
              </svg>
            ) : (
              <div
                style={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "999px",
                  background: "#C58F36",
                }}
              />
            )}
            <span>{badge}</span>
          </div>
        </div>

        {/* Center Main Content + Right Structured Preview Panel */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "36px",
            width: "100%",
          }}
        >
          {/* Left Headline Column */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              flex: 1,
              paddingRight: "8px",
            }}
          >
            <div
              style={{
                fontSize: "14px",
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: isDark ? "#A5BCA5" : "#287A45",
                marginBottom: "12px",
              }}
            >
              {eyebrow}
            </div>
            <div
              style={{
                fontSize: `${titleSize}px`,
                fontWeight: 700,
                lineHeight: 1.12,
                letterSpacing: "-0.03em",
                color: textPrimary,
                marginBottom: "16px",
              }}
            >
              {title}
            </div>
            <div
              style={{
                fontSize: "20px",
                lineHeight: 1.42,
                color: textMuted,
              }}
            >
              {description}
            </div>
          </div>

          {/* Right Dynamic Preview Card */}
          <div
            style={{
              width: "430px",
              flexShrink: 0,
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              padding: "20px 22px",
              borderRadius: "24px",
              background: cardBg,
              border: `1px solid ${cardBorder}`,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                paddingBottom: "10px",
                borderBottom: `1px solid ${dividerColor}`,
                flexShrink: 0,
              }}
            >
              <span
                style={{
                  fontSize: "15px",
                  fontWeight: 700,
                  color: textPrimary,
                }}
              >
                {panelTitle}
              </span>
              <span
                style={{
                  fontSize: "12px",
                  fontWeight: 600,
                  color: isDark ? "#C58F36" : "#1D6038",
                }}
              >
                PIN 816107
              </span>
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "10px",
              }}
            >
              {panelItems.slice(0, 4).map((item, idx) => (
                <div
                  key={`${item.label}-${idx}`}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "10px",
                    padding: "10px 14px",
                    borderRadius: "12px",
                    background: isDark ? "rgba(16, 45, 32, 0.55)" : "#F5F8F2",
                    border: `1px solid ${dividerColor}`,
                  }}
                >
                  <span
                    style={{
                      fontSize: "14px",
                      fontWeight: 600,
                      color: textPrimary,
                    }}
                  >
                    {item.label}
                  </span>
                  {item.value ? (
                    <span
                      style={{
                        fontSize: "12px",
                        fontWeight: 600,
                        flexShrink: 0,
                        color: isDark ? "#DCE9D8" : "#287A45",
                      }}
                    >
                      {item.value}
                    </span>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Contact & Domain Strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: "16px",
            borderTop: `1px solid ${dividerColor}`,
            fontSize: "15px",
            fontWeight: 500,
            color: textMuted,
          }}
        >
          <span>
            {footerNote ||
              "Shop No. 14, Mahatma Gandhi Bus Stand & Harindanga Bazar, Pakur"}
          </span>
          <span style={{ fontWeight: 700, color: textPrimary }}>
            {`${business.displayPhone}  ·  ${host}`}
          </span>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
    }
  );
}

export function renderHomeOgImage() {
  return createOgCardResponse({
    eyebrow: "Pakur, Jharkhand · Santhal Pargana",
    title: "Accounting, GST, ITR & Business Compliance",
    description:
      "Clear tax filing, Tally bookkeeping, CMA bank loan reports, company/NGO registration & e-tender help.",
    badge: `${googleBusinessProfile.rating.toFixed(1)} Google · ${googleBusinessProfile.totalReviews} Reviews`,
    showStar: true,
    panelTitle: "Core Practice Areas",
    panelItems: [
      { label: "GST Registration & Returns", value: "GSTR-1 / 3B" },
      { label: "Income Tax Return (ITR)", value: "ITR-1 to 6" },
      { label: "Tally & CMA Loan Reports", value: "CMA Finalist" },
      { label: "Company, NGO & E-Tender", value: "MCA / DSC" },
    ],
    tone: "forest",
  });
}

export function renderServicesHubOgImage() {
  const services = getAllServices();
  const categories = getAllCategories();

  return createOgCardResponse({
    eyebrow: `${services.length} Services · ${categories.length} Practice Areas`,
    title: "All Tax, Accounting & Registration Services",
    description:
      "Monthly GST & ITR filings, audit schedules, CMA bank project reports, Pvt Ltd/LLP/NGO setup, licenses & e-tenders.",
    badge: "Pakur & Nearby Towns",
    panelTitle: "Practice Categories",
    panelItems: [
      { label: "Taxation & GST", value: "GST / ITR" },
      { label: "Accounting, CMA & Audit", value: "Tally BRS" },
      { label: "Company, LLP & NGO Setup", value: "12A / 80G" },
      { label: "Udyam, FSSAI, TM, DSC", value: "E-Tenders" },
    ],
    tone: "sage",
  });
}

export function renderServiceDetailOgImage(slug: string) {
  const service = getServiceBySlug(slug);
  if (!service) {
    return renderServicesHubOgImage();
  }

  const category = getCategoryById(service.category);
  const benefits = service.benefits ?? [];
  const docCount = service.documents?.length ?? 0;

  return createOgCardResponse({
    eyebrow: `${category?.name ?? "Professional Service"} · Pakur, Jharkhand`,
    title: service.title,
    description: service.shortDescription,
    badge: service.cardSublabel || "Verified Filing",
    panelTitle: "Service Preview",
    panelItems: [
      {
        label: service.cardLabel || service.title,
        value: category?.name ?? "Compliance",
      },
      ...(benefits[0] ? [{ label: benefits[0].slice(0, 42) }] : []),
      ...(benefits[1] ? [{ label: benefits[1].slice(0, 42) }] : []),
      {
        label: docCount > 0 ? `${docCount} Key Documents Checked` : "Office & WhatsApp Filing",
        value: "CMA Review",
      },
    ],
    tone: "forest",
  });
}

export function renderAreasHubOgImage() {
  return createOgCardResponse({
    eyebrow: `${localAreas.length} Neighbouring Towns · JH & WB`,
    title: "Serving Pakur, Santhal Pargana & Border Bengal",
    description:
      "Walk-in consultations in Pakur plus fast WhatsApp GST, ITR, Tally & registration support for nearby towns.",
    badge: "GST Code 20 & Code 19",
    panelTitle: "Regional Coverage",
    panelItems: [
      { label: "Maheshpur · Hiranpur · Littipara", value: "Pakur" },
      { label: "Amrapara · Pakuria", value: "Pakur" },
      { label: "Barharwa · Sahibganj · Dumka · Godda", value: "Code 20" },
      { label: "Farakka · Dhulian · Murarai · Rampurhat", value: "Code 19" },
    ],
    tone: "cream",
  });
}

export function renderAreaDetailOgImage(slug: string) {
  const area = getLocalAreaBySlug(slug);
  if (!area) {
    return renderAreasHubOgImage();
  }

  const recommended = area.recommendedServices
    .map((s) => getServiceBySlug(s)?.title)
    .filter((t): t is string => Boolean(t));

  return createOgCardResponse({
    eyebrow: `${area.district} District, ${area.state} · GST Code ${area.gstStateCode}`,
    title: `Accounting, GST & Tax Services in ${area.name}`,
    description: `${area.distanceFromPakur}. Walk-in support at Pakur Bus Stand or fast WhatsApp filing.`,
    badge: `PIN ${area.pinCodes[0]}`,
    panelTitle: `Coverage for ${area.name}`,
    panelItems: [
      { label: recommended[0] ?? "GST Registration & Returns", value: "Active" },
      { label: recommended[1] ?? "Income Tax Return (ITR)", value: "Active" },
      { label: recommended[2] ?? "Tally & CMA Loan Reports", value: "Active" },
      { label: "Office + WhatsApp Filing", value: area.distanceFromPakur.replace("Approx. ", "") },
    ],
    tone: "forest",
  });
}

export function renderAboutOgImage() {
  return createOgCardResponse({
    eyebrow: "About The Practice · Pakur, Jharkhand",
    title: `${business.proprietor} (${business.qualification})`,
    description:
      "Personal accountability on every GST return, ITR, CMA loan report, and business registration.",
    badge: `${googleBusinessProfile.rating.toFixed(1)} Rating (${googleBusinessProfile.totalReviews} Reviews)`,
    showStar: true,
    panelTitle: "Practice Snapshot",
    panelItems: [
      { label: "Qualification", value: business.qualification },
      { label: "Primary Office", value: "Bus Stand, Pakur" },
      { label: "Second Location", value: "Harindanga Bazar" },
      { label: "Hours", value: "Mon–Sat · 10 AM – 8:30 PM" },
    ],
    tone: "sage",
  });
}

export function renderContactOgImage() {
  return createOgCardResponse({
    eyebrow: "Book A Consultation · Pakur, 816107",
    title: "Call, WhatsApp or Visit Our Pakur Office",
    description:
      "Send your requirement to confirm the exact document checklist, filing timeline, and transparent fees.",
    badge: "Mon–Sat · 10 AM – 8:30 PM",
    panelTitle: "Direct Contact",
    panelItems: [
      { label: "Phone / WhatsApp", value: business.displayPhone },
      { label: "Email", value: business.email },
      { label: "Bus Stand Office", value: "Shop No. 14, Pakur" },
      { label: "Harindanga Bazar", value: "Pakur – 816107" },
    ],
    tone: "cream",
  });
}
