import { business } from "@/config/business";
import { siteConfig } from "@/config/site";
import { googleBusinessProfile } from "@/features/about/data/google-reviews";
import { getAllServices } from "@/features/services/utils/get-service";

export const dynamic = "force-static";

export function GET() {
  const services = getAllServices();

  const lines = [
    `# ${business.name}`,
    "",
    `> Accounting, GST registration & return filing, Income Tax Return (ITR), Tally bookkeeping, CMA bank loan project reports, Company/LLP/NGO incorporation, licenses, and e-tender DSC services in Pakur, Jharkhand and neighbouring districts across Jharkhand & West Bengal.`,
    "",
    "## Quick Facts",
    `- Proprietor: ${business.proprietor} (${business.qualification})`,
    `- Primary Office: ${business.address.primary}`,
    `- Secondary Service Point: ${business.address.alternative}`,
    `- Coordinates: ${business.geo.latitude}, ${business.geo.longitude}`,
    `- Phone / WhatsApp: ${business.displayPhone} (${siteConfig.links.whatsapp})`,
    `- Email: ${business.email}`,
    `- Hours: ${business.hours.summary} (${business.hours.closedDay})`,
    `- Google Business Profile: ${business.googleBusinessProfileUrl} (${googleBusinessProfile.rating.toFixed(1)}/5 across ${googleBusinessProfile.totalReviews} reviews)`,
    `- Instagram: ${business.instagramUrl}`,
    `- Facebook: ${business.facebookUrl}`,
    "",
    "## Core Pages",
    `- [Home](${siteConfig.url}/): Overview, services, compliance process, tax calendar, and FAQs`,
    `- [All Services](${siteConfig.url}/services): Complete ${services.length}-service directory across 6 practice areas`,
    `- [About Us](${siteConfig.url}/about): Proprietor credentials, Google reviews, and Pakur office map`,
    `- [Contact](${siteConfig.url}/contact): Callback form, WhatsApp, phone, and office visit details`,
    `- [Services & Scope Summary (Markdown)](${siteConfig.url}/services.md): Machine-readable service catalog and compliance deadlines`,
    `- [Full Knowledge Bundle](${siteConfig.url}/llms-full.txt): Complete services, checklists, FAQs, and regional coverage`,
    "",
    "## Individual Service Pages",
    ...services.map(
      (s) => `- [${s.title}](${siteConfig.url}/services/${s.slug}): ${s.shortDescription}`
    ),
    "",
    "## Towns & Cities Served",
    ...business.serviceAreas.map(
      (area) =>
        `- ${area.name}, ${area.district} District, ${area.state} (GST State Code ${area.gstStateCode})`
    ),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
