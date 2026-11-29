import { OG_SIZE, renderAreasHubOgImage } from "@/lib/og-card";

export const alt =
  "Service Areas Across Pakur District, Santhal Pargana & West Bengal Border — ASAD Accounting & Tax Solution";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderAreasHubOgImage();
}
