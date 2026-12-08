"use client";

import { blogArticles, blogPageContent } from "@/content/blog";
import { StoryCarousel, type StoryCarouselItem } from "./StoryCarousel";

const blogItems: StoryCarouselItem[] = blogArticles.map((article) => ({
  id: article.slug,
  number: article.number,
  label: article.dateLabel,
  title: article.title,
  preview: article.preview,
  ctaLabel: "Read Story",
  href: `/blog/${article.slug}`,
  image: {
    src: article.image.src,
    alt: article.image.alt,
    position: article.image.position,
  },
}));

/**
 * Our Blog listing carousel — delegates to the shared StoryCarousel system.
 */
export function BlogCarousel() {
  return (
    <StoryCarousel
      headingId="blog-title"
      eyebrow={blogPageContent.eyebrow}
      title={blogPageContent.title}
      subtitle={blogPageContent.subtitle}
      items={blogItems}
      callout={blogPageContent.callout}
      storageKey="utmt-blog-active-index"
      initialIndex={1}
      showEditorialBand
      ariaLabel="Blog stories carousel"
    />
  );
}
