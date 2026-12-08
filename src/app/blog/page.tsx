import type { Metadata } from "next";
import { BlogCarousel } from "@/components/sections/BlogCarousel";

export const metadata: Metadata = {
  title: "Our Blog — Stories from the Field",
  description:
    "Discover experiences, insights and stories from the people and communities behind UTMT Society's work with indigenous bees.",
};

export default function BlogPage() {
  return (
    <main>
      <BlogCarousel />
    </main>
  );
}
