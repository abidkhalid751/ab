import type { Metadata } from "next";
import AboutPage from "./AboutPageClient";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn how ABHOSTER combines creativity, data, and technology to help businesses grow online.",
};

export default function Page() {
  return <AboutPage />;
}
