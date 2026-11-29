import { business } from "@/config/business";
import { siteConfig } from "@/config/site";
import { getAllCategories, getAllServices } from "@/features/services/utils/get-service";

export const dynamic = "force-static";

export function GET() {
  const services = getAllServices();
  const categories = getAllCategories();
  const categoryMap = new Map(categories.map((c) => [c.id, c.name]));

  const lines: string[] = [
    `# Services & Consultation — ${business.name}`,
    "",
    `> Led by ${business.proprietor} (${business.qualification}) in Pakur, Jharkhand.`,
    `> Phone / WhatsApp: ${business.displayPhone} | Email: ${business.email}`,
    "",
    "## Consultation & Pricing Model",
    "- Scope, document readiness, and transparent professional fees are confirmed directly with Md Asad Ansari before filing begins.",
    "- Walk-in consultations: Shop No. 14, Mahatma Gandhi Bus Stand, Pakur (Mon–Sat, 10:00 AM – 8:30 PM) and Harindanga Bazar, Pakur.",
    "- Remote WhatsApp filing available across Pakur District, Santhal Pargana (Sahibganj, Barharwa, Dumka, Godda), and West Bengal border towns (Farakka, Dhulian, Murarai, Rampurhat).",
    "",
    "## Practice Areas & Service List",
    "",
    "| Service | Category | URL | Summary |",
    "| --- | --- | --- | --- |",
    ...services.map(
      (s) =>
        `| ${s.title} | ${categoryMap.get(s.category) ?? s.category} | ${siteConfig.url}/services/${s.slug} | ${s.shortDescription} |`
    ),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
