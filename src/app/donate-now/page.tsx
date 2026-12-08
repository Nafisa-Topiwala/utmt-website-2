import type { Metadata } from "next";
import { DonatePageContent } from "@/components/sections/DonatePageContent";

export const metadata: Metadata = {
  title: "Donate Now",
  description:
    "Support forest communities, empower local livelihoods, and build a more sustainable and equitable future. Donate to UTMT Society.",
};

export default function DonateNowPage() {
  return (
    <main id="main">
      <DonatePageContent />
    </main>
  );
}
