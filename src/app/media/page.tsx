import type { Metadata } from "next";
import { MediaPageContent } from "@/components/sections/MediaPageContent";

export const metadata: Metadata = {
  title: "Media | Under The Mango Tree Society",
  description:
    "Awards, recognition and press coverage featuring Under The Mango Tree Society’s work with indigenous bees and rural communities across India.",
};

export default function MediaPage() {
  return <MediaPageContent />;
}
