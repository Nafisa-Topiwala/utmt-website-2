import type { Metadata } from "next";
import { CaseStudiesPageContent } from "@/components/sections/CaseStudiesPageContent";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Stories of change from UTMT Society: real people, stronger livelihoods and a healthier environment through beekeeping.",
};

export default function CaseStudiesPage() {
  return (
    <main id="main">
      <CaseStudiesPageContent />
    </main>
  );
}
