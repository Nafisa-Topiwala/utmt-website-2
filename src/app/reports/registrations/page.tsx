import type { Metadata } from "next";
import { ReportsDirectory } from "@/components/sections/ReportsDirectory";
import { registrationsContent } from "@/content/reports";

export const metadata: Metadata = {
  title: "Registrations",
  description:
    "Access UTMT Society’s official registration certificates and statutory documents.",
};

export default function RegistrationsPage() {
  return <ReportsDirectory {...registrationsContent} />;
}

