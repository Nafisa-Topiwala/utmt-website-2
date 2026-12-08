import type { Metadata } from "next";
import { ContactPageContent } from "@/components/sections/ContactPageContent";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with UTMT Society (Under The Mango Tree Society). Send us an enquiry or find our Mumbai head office and regional centres in Gujarat, Maharashtra and Madhya Pradesh.",
};

export default function ContactUsPage() {
  return (
    <main id="main">
      <ContactPageContent />
    </main>
  );
}
