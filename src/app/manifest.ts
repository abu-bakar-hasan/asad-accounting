import type { MetadataRoute } from "next";
import { business } from "@/config/business";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: business.name,
    short_name: business.shortName,
    description:
      "Accounting, GST registration & returns, ITR filing, CMA reports, Company/NGO setup, and e-tenders in Pakur, Jharkhand.",
    start_url: "/",
    display: "standalone",
    background_color: "#F8F9F6",
    theme_color: "#17452D",
    lang: "en-IN",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "48x48 32x32 16x16",
        type: "image/x-icon",
      },
      {
        src: "/images/branding/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/images/branding/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
