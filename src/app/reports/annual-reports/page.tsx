import type { Metadata } from "next";
import { ReportsDirectory } from "@/components/sections/ReportsDirectory";
import { annualReportsContent } from "@/content/reports";

export const metadata: Metadata = {
  title: "Annual Reports",
  description:
    "Explore UTMT Society's annual reports to learn more about our work, progress and impact across rural communities.",
};

export default function AnnualReportsPage() {
  return <ReportsDirectory {...annualReportsContent} />;
}
