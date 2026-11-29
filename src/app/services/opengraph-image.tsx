import { OG_SIZE, renderServicesHubOgImage } from "@/lib/og-card";

export const alt =
  "All Accounting, GST, ITR, Company Setup & E-Tender Services — ASAD Accounting & Tax Solution";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderServicesHubOgImage();
}
