"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  Megaphone,
  Search,
  Share2,
  Globe,
  Sparkles,
  MonitorSmartphone,
  Video,
  Palette,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";
import { PortfolioHero } from "@/components/portfolio/PortfolioHero";
import { PortfolioMarquee } from "@/components/portfolio/Marquee";
import { TestimonialQuote } from "@/components/portfolio/TestimonialQuote";
import { PricingSection } from "@/components/portfolio/PricingSection";
import { TestimonialCarousel } from "@/components/portfolio/TestimonialCarousel";
import { ProjectsShowcase } from "@/components/portfolio/ProjectsShowcase";
import { PartnerSection } from "@/components/portfolio/PartnerSection";
import { PortfolioFooter } from "@/components/portfolio/PortfolioFooter";
import { BottomNav } from "@/components/portfolio/BottomNav";

const ease = [0.22, 1, 0.36, 1] as const;

type Project = {
  title: string;
  client: string;
  category: string;
  description: string;
  results: string[];
  icon: LucideIcon;
  color: string;
};

const categories = ["All", "Paid Ads", "SEO", "AI", "Creative", "Social Media"] as const;

const projects: Project[] = [
  {
    title: "E-commerce Revenue Boost",
    client: "Fashion Retail Brand",
    category: "Paid Ads",
    description:
      "Scaled Google & Meta ad campaigns for a UK fashion brand, achieving 4.2x ROAS through strategic audience segmentation and creative A/B testing.",
    results: ["4.2x ROAS", "320% revenue increase", "42% lower CPA"],
    icon: Megaphone,
    color: "bg-blue-500/10 text-blue-600",
  },
  {
    title: "National SEO Domination",
    client: "SaaS Platform",
    category: "SEO",
    description:
      "Comprehensive SEO overhaul including technical audit, content strategy, and link building — ranking 85+ keywords on page one within 6 months.",
    results: ["85+ page-1 keywords", "248% organic traffic", "3x lead generation"],
    icon: Search,
    color: "bg-emerald-500/10 text-emerald-600",
  },
  {
    title: "AI Customer Support Bot",
    client: "Telecom Provider",
    category: "AI",
    description:
      "Deployed a WhatsApp chatbot handling 12,000+ monthly conversations with 94% resolution rate, reducing support costs by 60%.",
    results: ["12K+ monthly chats", "94% resolution rate", "60% cost reduction"],
    icon: Sparkles,
    color: "bg-violet-500/10 text-violet-600",
  },
  {
    title: "Brand Identity Redesign",
    client: "FinTech Startup",
    category: "Creative",
    description:
      "Complete visual identity including logo, brand guidelines, pitch deck, and social templates — establishing a premium market position.",
    results: ["Full brand system", "200+ assets delivered", "3-week turnaround"],
    icon: Palette,
    color: "bg-rose-500/10 text-rose-600",
  },
  {
    title: "Social Media Growth Campaign",
    client: "Restaurant Chain",
    category: "Social Media",
    description:
      "Organic and paid social strategy across Instagram and TikTok, growing following by 15K in 3 months with viral reel content.",
    results: ["+15K followers", "2.8M impressions", "8x engagement rate"],
    icon: Share2,
    color: "bg-amber-500/10 text-amber-600",
  },
  {
    title: "AI-Optimised Website Build",
    client: "Real Estate Agency",
    category: "Creative",
    description:
      "Designed and developed a conversion-focused website with AI-powered property search, CMS integration, and Core Web Vitals score of 98.",
    results: ["98 performance score", "3.2s avg session", "45% more enquiries"],
    icon: MonitorSmartphone,
    color: "bg-cyan-500/10 text-cyan-600",
  },
  {
    title: "Meta Ads for Lead Gen",
    client: "Education Platform",
    category: "Paid Ads",
    description:
      "Facebook and Instagram lead generation funnels with dynamic creative optimisation — delivering qualified leads at scale.",
    results: ["1,200+ leads/month", "£3.40 cost per lead", "28% conversion rate"],
    icon: Globe,
    color: "bg-indigo-500/10 text-indigo-600",
  },
  {
    title: "Product Video Campaign",
    client: "Consumer Electronics",
    category: "Creative",
    description:
      "Produced a series of product launch videos, unboxings, and social-first ads — driving 1.5M views across YouTube and Meta.",
    results: ["1.5M total views", "12 videos produced", "35% watch-through rate"],
    icon: Video,
    color: "bg-pink-500/10 text-pink-600",
  },
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.06, ease }}
      className="group relative"
    >
      <div className="relative h-full overflow-hidden rounded-2xl border border-white/60 bg-white/50 p-6 backdrop-blur-xl transition-all duration-300 hover:bg-white/70 sm:p-7">

        <div className="relative">
          <div className="mb-5 flex items-start justify-between">
            <div
              className={`flex h-11 w-11 items-center justify-center rounded-xl ${project.color} transition-all duration-300`}
            >
              <project.icon size={20} strokeWidth={1.6} />
            </div>
            <span className="rounded-full border border-black/[0.04] bg-white/70 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-gray-400">
              {project.category}
            </span>
          </div>

          <h3 className="text-[16px] font-semibold tracking-tight text-gray-900">
            {project.title}
          </h3>
          <p className="mt-1 text-[12px] font-medium text-blue-500">{project.client}</p>

          <p className="mt-3 text-[13px] leading-relaxed text-gray-400 transition-colors duration-300 group-hover:text-gray-500">
            {project.description}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {project.results.map((result) => (
              <span
                key={result}
                className="rounded-full border border-black/[0.04] bg-[#f0f0ee] px-3 py-1 text-[11px] font-medium text-gray-600"
              >
                {result}
              </span>
            ))}
          </div>

          <div className="mt-4 flex items-center gap-1">
            <span className="text-[12px] font-medium text-blue-500/0 transition-all duration-300 group-hover:text-blue-500">
              View details
            </span>
            <ArrowUpRight
              size={13}
              className="translate-y-1 text-blue-500/0 transition-all duration-300 group-hover:translate-y-0 group-hover:text-blue-500"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function Stats() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const items = [
    { value: "150+", label: "Projects Delivered" },
    { value: "95%", label: "Client Retention" },
    { value: "4.2x", label: "Average ROAS" },
    { value: "5+", label: "Years Experience" },
  ];

  return (
    <div ref={ref} className="mx-auto mt-12 grid max-w-3xl grid-cols-2 gap-4 sm:mt-16 sm:grid-cols-4">
      {items.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: i * 0.08, ease }}
          className="rounded-2xl border border-white/60 bg-white/40 p-5 text-center backdrop-blur-xl"
        >
          <p className="text-2xl font-bold text-gray-900 sm:text-3xl">{stat.value}</p>
          <p className="mt-1 text-[12px] text-gray-400">{stat.label}</p>
        </motion.div>
      ))}
    </div>
  );
}

function CaseStudiesSection() {
  const [active, setActive] = useState<string>("All");
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-80px" });

  const filtered =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section className="relative overflow-hidden py-20">
      <div className="pointer-events-none absolute right-[-10%] top-16 h-[500px] w-[500px] rounded-full bg-blue-100/40 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 left-[-5%] h-[400px] w-[400px] rounded-full bg-blue-50/50 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div ref={headerRef} className="mx-auto max-w-2xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, ease }}
            className="text-[11px] font-medium uppercase tracking-[0.25em] text-gray-400"
          >
            Case Studies
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.08, ease }}
            className="mt-3 text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl"
          >
            Results that speak for themselves
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.14, ease }}
            className="mt-3 text-[14px] text-gray-400"
          >
            Real projects. Real metrics. See how we help brands grow with data-driven
            marketing, AI automation, and creative excellence.
          </motion.p>
        </div>

        <Stats />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2, ease }}
          className="mt-12 flex flex-wrap justify-center gap-2 sm:mt-14"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`rounded-full px-4 py-2 text-[13px] font-medium transition-all duration-200 ${
                active === cat
                  ? "border border-blue-200 bg-white text-blue-600 shadow-sm"
                  : "border border-transparent text-gray-400 hover:text-gray-600"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <ProjectCard key={project.title} project={project} index={i} />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

export default function PortfolioPageClient() {
  return (
    <div className="min-h-screen bg-white font-neue">
      <PortfolioHero />
      <PortfolioMarquee />
      <TestimonialQuote />
      <PricingSection />
      <TestimonialCarousel />
      <ProjectsShowcase />
      <CaseStudiesSection />
      <PartnerSection />
      <PortfolioFooter />
      <BottomNav />
    </div>
  );
}
