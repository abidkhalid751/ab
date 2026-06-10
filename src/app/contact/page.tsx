import type { Metadata } from "next";
import { ContactPageContent } from "@/components/ContactPageContent";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Reach Abhoster for tailored digital marketing solutions that drive results.",
};

export default function ContactPage() {
  return <ContactPageContent />;
}
