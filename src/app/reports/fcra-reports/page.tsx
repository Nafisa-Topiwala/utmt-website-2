import type { Metadata } from "next";
import { ReportsDirectory } from "@/components/sections/ReportsDirectory";
import { fcraReportsContent } from "@/content/reports";

export const metadata: Metadata = {
  title: "FCRA Reports",
  description:
    "Access UTMT Society’s FCRA audited reports and quarterly submissions.",
};

export default function FcraReportsPage() {
  return <ReportsDirectory {...fcraReportsContent} />;
}
