import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
  noIndex?: boolean;
  type?: "website" | "article";
  includeFallbackOgImage?: boolean;
}

/**
 * Builds consistent Next.js Metadata with canonical URL, Open Graph, Twitter cards,
 * and robot directives grounded in the site's canonical base URL.
 */
export function createPageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  noIndex = false,
  type = "website",
  includeFallbackOgImage = false,
}: PageMetadataInput): Metadata {
  const normalizedPath = path === "/" ? "/" : path.startsWith("/") ? path : `/${path}`;
  const fullUrl = normalizedPath === "/" ? siteConfig.url : `${siteConfig.url}${normalizedPath}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: normalizedPath,
    },
    openGraph: {
      type,
      locale: siteConfig.locale,
      alternateLocale: ["hi_IN"],
      url: fullUrl,
      siteName: siteConfig.name,
      title,
      description,
      ...(includeFallbackOgImage
        ? {
            images: [
              {
                url: "/opengraph-image",
                width: 1200,
                height: 630,
                alt: `${siteConfig.name} — Pakur, Jharkhand`,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(includeFallbackOgImage ? { images: ["/twitter-image"] } : {}),
    },
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: true,
          },
        }
      : {}),
  };
}
