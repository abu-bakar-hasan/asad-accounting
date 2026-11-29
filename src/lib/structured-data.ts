import { business } from "@/config/business";
import { siteConfig } from "@/config/site";
import { localAreas, type LocalArea } from "@/config/local-areas";
import { googleBusinessProfile } from "@/features/about/data/google-reviews";
import { getAllServices } from "@/features/services/utils/get-service";
import type { Service, ServiceCategory } from "@/features/services/types/service";

const ORG_ID = `${siteConfig.url}/#organization`;
const WEBSITE_ID = `${siteConfig.url}/#website`;
const PERSON_ID = `${siteConfig.url}/#proprietor`;

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface FaqEntry {
  question: string;
  answer: string;
}

function absoluteUrl(path: string): string {
  if (path === "/") return siteConfig.url;
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[], pageUrl: string) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${pageUrl}#breadcrumb`,
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildFaqSchema(faqs: FaqEntry[], pageUrl: string) {
  return {
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildProprietorSchema() {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: business.proprietor,
    alternateName: business.proprietorLegalName,
    jobTitle: `Proprietor & ${business.category}`,
    description: `${business.proprietor} (${business.qualification}) leads ${business.name} in Pakur, Jharkhand.`,
    worksFor: { "@id": ORG_ID },
    sameAs: [business.instagramUrl],
  };
}

export function buildLocalBusinessSchema(options?: { includeCatalog?: boolean; includeReviews?: boolean }) {
  const allServices = getAllServices();

  const areaServed = [
    {
      "@type": "City",
      name: business.address.city,
      containedInPlace: {
        "@type": "State",
        name: business.address.state,
        containedInPlace: { "@type": "Country", name: "India" },
      },
    },
    ...localAreas.map((area) => ({
      "@type": "City",
      name: area.name,
      containedInPlace: {
        "@type": "State",
        name: area.state,
        containedInPlace: { "@type": "Country", name: "India" },
      },
    })),
  ];

  const base: Record<string, unknown> = {
    "@type": ["AccountingService", "ProfessionalService"],
    "@id": ORG_ID,
    name: business.name,
    alternateName: [business.hiName, googleBusinessProfile.name],
    url: siteConfig.url,
    logo: `${siteConfig.url}/images/branding/icon-512.png`,
    image: `${siteConfig.url}/images/asad-owner.webp`,
    description: siteConfig.description,
    telephone: business.phone,
    email: business.email,
    priceRange: "₹₹",
    currenciesAccepted: "INR",
    paymentAccepted: "Cash, UPI, Bank Transfer",
    knowsLanguage: ["en", "hi"],
    founder: { "@id": PERSON_ID },
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address.street,
      addressLocality: business.address.city,
      addressRegion: business.address.stateCode,
      postalCode: business.address.postalCode,
      addressCountry: business.address.countryCode,
    },
    department: {
      "@type": "AccountingService",
      name: `${business.name} — Harindanga Bazar`,
      telephone: business.phone,
      address: {
        "@type": "PostalAddress",
        streetAddress: business.address.alternativeStreet,
        addressLocality: business.address.city,
        addressRegion: business.address.stateCode,
        postalCode: business.address.postalCode,
        addressCountry: business.address.countryCode,
      },
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: business.geo.latitude,
      longitude: business.geo.longitude,
    },
    hasMap: business.googleMapsUrl,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [...business.hours.daysOfWeek],
        opens: business.hours.opens,
        closes: business.hours.closes,
      },
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: business.phone,
      email: business.email,
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi"],
    },
    sameAs: [
      business.googleBusinessProfileUrl,
      business.googleMapsUrl,
      business.instagramUrl,
    ],
    areaServed,
  };

  if (options?.includeCatalog) {
    base.hasOfferCatalog = {
      "@type": "OfferCatalog",
      name: "Accounting, Taxation, Registration & Tender Services",
      itemListElement: allServices.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.shortDescription,
          url: absoluteUrl(`/services/${service.slug}`),
        },
      })),
    };
  }

  if (options?.includeReviews) {
    base.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: googleBusinessProfile.rating,
      reviewCount: googleBusinessProfile.totalReviews,
      bestRating: 5,
      worstRating: 1,
    };
    base.review = googleBusinessProfile.reviews.map((review) => ({
      "@type": "Review",
      author: {
        "@type": "Person",
        name: review.author,
      },
      reviewRating: {
        "@type": "Rating",
        ratingValue: review.rating,
        bestRating: 5,
        worstRating: 1,
      },
      reviewBody: review.text,
    }));
  }

  return base;
}

export function buildHomePageGraph(faqs: FaqEntry[]) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: siteConfig.url,
        name: business.name,
        alternateName: business.hiName,
        description: siteConfig.description,
        inLanguage: ["en-IN", "hi-IN"],
        publisher: { "@id": ORG_ID },
      },
      {
        "@type": "WebPage",
        "@id": `${siteConfig.url}/#webpage`,
        url: siteConfig.url,
        name: `${business.name} — Pakur, Jharkhand`,
        description: siteConfig.description,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORG_ID },
        inLanguage: "en-IN",
      },
      buildProprietorSchema(),
      buildLocalBusinessSchema({ includeCatalog: true }),
      buildFaqSchema(faqs, siteConfig.url),
    ],
  };
}

export function buildServicesDirectoryGraph(services: Service[]) {
  const pageUrl = absoluteUrl("/services");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: `Accounting, GST, ITR & Business Registration Services | ${business.name}`,
        description:
          "Complete directory of GST, Income Tax Return, Tally bookkeeping, CMA project reports, company & NGO registration, licenses, and e-tender services in Pakur.",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORG_ID },
      },
      {
        "@type": "ItemList",
        "@id": `${pageUrl}#servicelist`,
        numberOfItems: services.length,
        itemListElement: services.map((service, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: service.title,
          url: absoluteUrl(`/services/${service.slug}`),
        })),
      },
      buildBreadcrumbSchema(
        [
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ],
        pageUrl
      ),
    ],
  };
}

export function buildServiceDetailGraph(service: Service, category?: ServiceCategory) {
  const pageUrl = absoluteUrl(`/services/${service.slug}`);
  const nodes: Record<string, unknown>[] = [
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: service.seoTitle || `${service.title} in Pakur, Jharkhand`,
      description: service.seoDescription || service.description,
      isPartOf: { "@id": WEBSITE_ID },
      mainEntity: { "@id": `${pageUrl}#service` },
    },
    {
      "@type": "Service",
      "@id": `${pageUrl}#service`,
      name: service.title,
      serviceType: category?.name || "Accounting & Tax Consultancy",
      description: service.description,
      url: pageUrl,
      provider: { "@id": ORG_ID },
      areaServed: [
        { "@type": "City", name: "Pakur" },
        ...localAreas.map((area) => ({ "@type": "City", name: area.name })),
      ],
      availableChannel: {
        "@type": "ServiceChannel",
        serviceLocation: {
          "@type": "Place",
          name: `${business.name} — Bus Stand, Pakur`,
          address: {
            "@type": "PostalAddress",
            streetAddress: business.address.street,
            addressLocality: business.address.city,
            addressRegion: business.address.stateCode,
            postalCode: business.address.postalCode,
            addressCountry: business.address.countryCode,
          },
        },
        servicePhone: business.phone,
      },
    },
    buildBreadcrumbSchema(
      [
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
        { name: service.title, path: `/services/${service.slug}` },
      ],
      pageUrl
    ),
  ];

  if (service.faqs && service.faqs.length > 0) {
    nodes.push(
      buildFaqSchema(
        service.faqs.map((faq) => ({ question: faq.question, answer: faq.answer })),
        pageUrl
      )
    );
  }

  return {
    "@context": "https://schema.org",
    "@graph": nodes,
  };
}

export function buildAboutPageGraph() {
  const pageUrl = absoluteUrl("/about");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: `About ${business.name} — ${business.proprietor} (${business.qualification})`,
        description: `Meet ${business.proprietor} (${business.qualification}), proprietor of ${business.name} in Pakur, Jharkhand.`,
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: { "@id": ORG_ID },
      },
      buildProprietorSchema(),
      buildLocalBusinessSchema({ includeReviews: true }),
      buildBreadcrumbSchema(
        [
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ],
        pageUrl
      ),
    ],
  };
}

export function buildContactPageGraph() {
  const pageUrl = absoluteUrl("/contact");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: `Contact ${business.name} — Pakur, Jharkhand`,
        description: `Visit ${business.address.primary} or call ${business.displayPhone} for GST, ITR, accounting, and business registration help.`,
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: { "@id": ORG_ID },
      },
      buildLocalBusinessSchema(),
      buildBreadcrumbSchema(
        [
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ],
        pageUrl
      ),
    ],
  };
}

export function buildAreasHubGraph(areas: LocalArea[]) {
  const pageUrl = absoluteUrl("/areas");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: `Service Areas Across Pakur, Santhal Pargana & Border West Bengal | ${business.name}`,
        description:
          "Accounting, GST, ITR, CMA reports, and registration services across Pakur blocks (Maheshpur, Hiranpur, Littipara, Amrapara, Pakuria), Barharwa, Sahibganj, Dumka, Godda, Farakka, Dhulian, Murarai & Rampurhat.",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORG_ID },
      },
      {
        "@type": "ItemList",
        "@id": `${pageUrl}#arealist`,
        numberOfItems: areas.length,
        itemListElement: areas.map((area, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: `${area.name}, ${area.state}`,
          url: absoluteUrl(`/areas/${area.slug}`),
        })),
      },
      buildBreadcrumbSchema(
        [
          { name: "Home", path: "/" },
          { name: "Service Areas", path: "/areas" },
        ],
        pageUrl
      ),
    ],
  };
}

export function buildAreaDetailGraph(area: LocalArea) {
  const pageUrl = absoluteUrl(`/areas/${area.slug}`);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: area.seoTitle,
        description: area.seoDescription,
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: { "@id": `${pageUrl}#service` },
      },
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: `Accounting, GST & Tax Consultancy in ${area.name}, ${area.state}`,
        serviceType: "Accounting, Taxation, Registration & Tender Consultancy",
        description: area.summary,
        url: pageUrl,
        provider: { "@id": ORG_ID },
        areaServed: {
          "@type": "City",
          name: area.name,
          containedInPlace: {
            "@type": "AdministrativeArea",
            name: `${area.district}, ${area.state}`,
          },
        },
      },
      buildBreadcrumbSchema(
        [
          { name: "Home", path: "/" },
          { name: "Service Areas", path: "/areas" },
          { name: `${area.name}, ${area.state}`, path: `/areas/${area.slug}` },
        ],
        pageUrl
      ),
      buildFaqSchema(
        area.faqs.map((faq) => ({ question: faq.question, answer: faq.answer })),
        pageUrl
      ),
    ],
  };
}

export function buildSimplePageBreadcrumbGraph(title: string, path: string) {
  const pageUrl = absoluteUrl(path);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: `${title} — ${business.name}`,
        isPartOf: { "@id": WEBSITE_ID },
      },
      buildBreadcrumbSchema(
        [
          { name: "Home", path: "/" },
          { name: title, path },
        ],
        pageUrl
      ),
    ],
  };
}
