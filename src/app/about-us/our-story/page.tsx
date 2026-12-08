import type { Metadata } from "next";
import { OurStoryPageContent } from "@/components/sections/OurStoryPageContent";

export const metadata: Metadata = {
  title: "Our Story | Under The Mango Tree Society",
  description:
    "Under The Mango Tree Society empowers rural and tribal farmers across India through indigenous beekeeping, biodiversity conservation, and sustainable livelihoods.",
};

export default function OurStoryPage() {
  return <OurStoryPageContent />;
}
