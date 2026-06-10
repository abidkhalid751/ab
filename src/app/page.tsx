import { Hero } from "@/components/home/Hero";
import { LogoMarquee } from "@/components/home/LogoMarquee";
import { ServicesSection } from "@/components/home/ServicesSection";
import { MarketingCategoriesSection } from "@/components/home/MarketingCategoriesSection";
import { AiSolutionsSection } from "@/components/home/AiSolutionsSection";
import { MarketingStatsSection } from "@/components/home/MarketingStatsSection";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";
import { ProcessSection } from "@/components/home/ProcessSection";
import { CtaSection } from "@/components/home/CtaSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <LogoMarquee />
      <ServicesSection />
      <MarketingCategoriesSection />
      <AiSolutionsSection />
      <MarketingStatsSection />
      <WhyChooseSection />
      <ProcessSection />
      <CtaSection />
    </>
  );
}
