import { OG_SIZE, renderAboutOgImage } from "@/lib/og-card";

export const alt =
  "About Md Asad Ansari (CMA Finalist) — ASAD Accounting & Tax Solution, Pakur";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderAboutOgImage();
}
