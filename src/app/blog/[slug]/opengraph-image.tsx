import { blogPosts } from "@/data/blogPosts";
import { createPortfolioOgImage, OG_IMAGE_SIZE } from "@/lib/ogImage";

export const alt = "Deekshith M — Blog & Technical Notes";
export const size = OG_IMAGE_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);

  return createPortfolioOgImage({
    badge: "BLOG & NOTES",
    title: post?.title ?? "Blog & Notes — Deekshith M",
    subtitle:
      post?.summary ??
      "Technical notes on full-stack development, cloud deployments, and AI.",
    tags: post?.tags ?? ["Full Stack", "Docker", "AWS", "TypeScript"],
    domain: "deekshith.site",
  });
}
