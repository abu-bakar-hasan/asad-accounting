import { business } from "@/config/business";
import { siteConfig } from "@/config/site";
import { localAreas } from "@/config/local-areas";
import { googleBusinessProfile } from "@/features/about/data/google-reviews";
import { getAllCategories, getAllServices } from "@/features/services/utils/get-service";

export const dynamic = "force-static";

export function GET() {
  const services = getAllServices();
  const categories = getAllCategories();
  const categoryMap = new Map(categories.map((c) => [c.id, c.name]));

  const sections: string[] = [
    `# ${business.name} — Complete Practice & Local Coverage Reference`,
    "",
    `Canonical Website: ${siteConfig.url}`,
    `Google Business Profile: ${business.googleBusinessProfileUrl}`,
    `Google Maps: ${business.googleMapsUrl}`,
    `Rating: ${googleBusinessProfile.rating.toFixed(1)} / 5 (${googleBusinessProfile.totalReviews} Google reviews)`,
    `Proprietor: ${business.proprietor} (${business.qualification})`,
    `Primary Address: ${business.address.primary}`,
    `Secondary Address: ${business.address.alternative}`,
    `Phone / WhatsApp: ${business.displayPhone}`,
    `Email: ${business.email}`,
    `Working Hours: ${business.hours.summary}; ${business.hours.closedDay}`,
    "",
    "## Fee & Scope Policy",
    business.disclaimer,
    "",
    "## Standard Statutory Deadlines Reference",
    "- GSTR-1 (monthly filers): 11th of every month",
    "- GSTR-3B (monthly filers): 20th of every month",
    "- EPF & ESIC monthly challan: 15th of every month",
    "- Advance Tax installments: 15th June, 15th September, 15th December, 15th March",
    "- ITR (Non-audit individuals & small businesses): 31st July",
    "- ITR (Tax audit & companies): 31st October",
    "",
    "## Detailed Services Catalog",
    "",
  ];

  for (const service of services) {
    sections.push(`### ${service.title} (${categoryMap.get(service.category) ?? service.category})`);
    sections.push(`URL: ${siteConfig.url}/services/${service.slug}`);
    sections.push(`Summary: ${service.shortDescription}`);
    sections.push(`Overview: ${service.description}`);
    if (service.benefits?.length) {
      sections.push("Benefits:");
      service.benefits.forEach((b) => sections.push(`- ${b}`));
    }
    if (service.documents?.length) {
      sections.push("Documents Typically Required:");
      service.documents.forEach((d) => sections.push(`- ${d}`));
    }
    if (service.faqs?.length) {
      sections.push("FAQs:");
      service.faqs.forEach((f) => {
        sections.push(`- Q: ${f.question}`);
        sections.push(`  A: ${f.answer}`);
      });
    }
    sections.push("");
  }

  sections.push("## Regional & Neighbouring Town Coverage", "");

  for (const area of localAreas) {
    sections.push(`### ${area.name}, ${area.district} District, ${area.state}`);
    sections.push(`URL: ${siteConfig.url}/areas/${area.slug}`);
    sections.push(`PIN Code(s): ${area.pinCodes.join(", ")} | GST State Code: ${area.gstStateCode}`);
    sections.push(`Distance & Access: ${area.distanceFromPakur} via ${area.travelRoute}`);
    sections.push(`Overview: ${area.summary}`);
    sections.push(`Local Economy Context: ${area.localEconomy}`);
    sections.push("Key Compliance Focus:");
    area.complianceFocus.forEach((item) => sections.push(`- ${item}`));
    sections.push("Local FAQs:");
    area.faqs.forEach((f) => {
      sections.push(`- Q: ${f.question}`);
      sections.push(`  A: ${f.answer}`);
    });
    sections.push("");
  }

  return new Response(sections.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
