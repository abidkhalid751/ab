import type { Metadata } from "next";
import { ServicesIndexClient } from "@/components/services/ServicesIndexClient";
import { getAllServices } from "@/lib/services";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore ABHOSTER's digital marketing, SEO, paid ads, web design, and AI automation services.",
  openGraph: {
    title: `Services | ${site.name}`,
    description:
      "Explore ABHOSTER's digital marketing, SEO, paid ads, web design, and AI automation services.",
    url: `${site.domain}/services`,
    siteName: site.name,
    type: "website",
  },
};

export default function ServicesPage() {
  const allServices = getAllServices();
  const coreServices = allServices.filter((service) => service.category === "core");
  const aiServices = allServices.filter((service) => service.category === "ai");

  return <ServicesIndexClient coreServices={coreServices} aiServices={aiServices} />;
}
