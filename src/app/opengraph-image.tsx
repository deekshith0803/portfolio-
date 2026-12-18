import { createPortfolioOgImage, OG_IMAGE_SIZE } from "@/lib/ogImage";

export const alt =
  "Deekshith M — Full Stack Developer & AI Engineer · Kerala, India";
export const size = OG_IMAGE_SIZE;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return createPortfolioOgImage({
    badge: "DEEKSHITH M",
    title: "Deekshith M",
    subtitle: "Full Stack Developer & AI Engineer · Kerala, India",
    domain: "deekshith.site",
  });
}
