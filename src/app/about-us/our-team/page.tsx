import type { Metadata } from "next";
import { OurTeamPageContent } from "@/components/sections/OurTeamPageContent";

export const metadata: Metadata = {
  title: "Our Team | Under The Mango Tree Society",
  description:
    "Meet the Managing Committee, Leadership Team, Consultants, Programme Teams and Core Team guiding Under The Mango Tree Society.",
};

export default function OurTeamPage() {
  return <OurTeamPageContent />;
}
