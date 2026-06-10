import type { Metadata } from "next";
import PortfolioPageClient from "./PortfolioPageClient";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "See real results from ABHOSTER's digital marketing, AI solutions, and creative work for brands worldwide.",
};

export default function Page() {
  return <PortfolioPageClient />;
}
