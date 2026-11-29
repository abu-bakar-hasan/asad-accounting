import { business } from "./business";

const resolvedSiteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://asad-accountancy.vercel.app"
).replace(/\/$/, "");

export const siteConfig = {
  name: business.name,
  shortName: business.shortName,
  description:
    "GST registration & return filing, Income Tax Return (ITR), Tally accounting, CMA bank loan reports, company/NGO incorporation, and e-tender DSC support in Pakur, Jharkhand & Santhal Pargana.",
  url: resolvedSiteUrl,
  locale: "en_IN",
  ogImage: "/opengraph-image",
  links: {
    whatsapp: "https://wa.me/918797124734",
    instagram: business.instagramUrl,
    facebook: business.facebookUrl,
    googleBusinessProfile: business.googleBusinessProfileUrl,
    googleMaps: business.googleMapsUrl,
  },
};
