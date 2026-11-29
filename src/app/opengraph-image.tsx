import { OG_SIZE, renderHomeOgImage } from "@/lib/og-card";

export const alt =
  "ASAD Accounting & Tax Solution — GST, ITR, Tally Bookkeeping & Business Setup in Pakur, Jharkhand";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderHomeOgImage();
}
