import type { Metadata } from "next";
import { ProgrammesPageContent } from "@/components/sections/ProgrammesPageContent";

export const metadata: Metadata = {
  title: "Our Programmes",
  description:
    "Explore UTMT Society's state programmes in Maharashtra, Gujarat and Madhya Pradesh — sustainable beekeeping, farmer training and stronger rural livelihoods.",
};

export default function OurProgrammesPage() {
  return (
    <main id="main">
      <ProgrammesPageContent />
    </main>
  );
}
