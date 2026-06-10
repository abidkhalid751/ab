import { aiMarketingServices, services } from "@/lib/content";

export type ServicePage = {
  slug: string;
  icon: string;
  eyebrow: string;
  title: string;
  summary: string;
  description: string;
  highlights: string[];
  category: "core" | "ai";
};

const coreDescriptions: Record<string, string> = {
  "digital-marketing":
    "We build end-to-end digital marketing programmes that connect your brand with the right audience at every stage of the buyer journey. From content and email to performance campaigns, every tactic is tied to measurable business outcomes.",
  seo:
    "Our SEO services combine technical audits, keyword strategy, on-page optimisation, and authority-building to help you rank for the searches that matter most. We focus on sustainable organic growth—not shortcuts.",
  "social-media":
    "Grow your brand on Facebook, Instagram, TikTok, and beyond with paid and organic social strategies. We manage Meta ads, create scroll-stopping content, and build communities that convert followers into customers.",
  "google-ads":
    "Maximise return on ad spend with expertly managed Google Ads campaigns across Search, Display, Shopping, and YouTube. We handle keyword research, bidding strategy, landing page alignment, and transparent reporting.",
  graphics:
    "Stand out with professional graphic design tailored to your brand—from logos and social creatives to marketing collateral and visual identity systems that leave a lasting impression.",
  "web-dev":
    "Get a fast, mobile-friendly website built for conversions and search visibility. Our design and development team delivers clean code, modern UX, and SEO foundations that help you attract and convert visitors.",
  hosting:
    "Keep your site online and performing with reliable cloud and managed WordPress hosting. Fast load times, security updates, and scalable infrastructure—available as a complement to our marketing services.",
};

const aiServiceMeta: Record<
  string,
  { icon: string; highlights: string[]; description: string }
> = {
  "whatsapp-chatbot": {
    icon: "message-circle",
    highlights: [
      "24/7 automated customer support on WhatsApp",
      "Lead qualification and instant responses",
      "Seamless handoff to human agents when needed",
      "Integration with your CRM and sales workflows",
    ],
    description:
      "Deploy AI-powered WhatsApp chatbots that answer questions, qualify leads, and nurture prospects around the clock—so your team can focus on closing deals, not replying to repetitive messages.",
  },
  "ai-calling-agent": {
    icon: "bot",
    highlights: [
      "Outbound calls for lead follow-up and reminders",
      "Appointment booking and scheduling automation",
      "Natural voice conversations at scale",
      "Call logging and performance analytics",
    ],
    description:
      "Scale your outreach with intelligent AI calling agents that handle outbound calls, book appointments, and follow up on leads—delivering consistent conversations without expanding your headcount.",
  },
  "ai-email-management": {
    icon: "mail",
    highlights: [
      "Automated inbox triage and smart replies",
      "Personalised email campaign sequences",
      "Lead nurturing and follow-up automation",
      "Analytics on open rates and engagement",
    ],
    description:
      "Streamline your email operations with AI that drafts responses, personalises outreach, and manages campaigns—keeping your inbox organised and your pipeline moving.",
  },
  "ai-website-design": {
    icon: "monitor-smartphone",
    highlights: [
      "AI-assisted design for faster turnaround",
      "Mobile-first, conversion-optimised layouts",
      "Built-in SEO and performance best practices",
      "Scalable sites for growing businesses",
    ],
    description:
      "Launch a high-performing website faster with AI-assisted design and development. We combine smart automation with human expertise to deliver sites that look great, load fast, and convert visitors into customers.",
  },
};

const coreServices: ServicePage[] = services.map((service) => ({
  slug: service.id,
  icon: service.icon,
  eyebrow: "Our Services",
  title: service.title,
  summary: service.summary,
  description: coreDescriptions[service.id] ?? service.summary,
  highlights: [...service.highlights],
  category: "core",
}));

const aiServices: ServicePage[] = aiMarketingServices.map((service) => {
  const slug = service.id;
  const meta = aiServiceMeta[slug];

  return {
    slug,
    icon: meta?.icon ?? "bot",
    eyebrow: "AI Solutions",
    title: service.title,
    summary: service.description,
    description: meta?.description ?? service.description,
    highlights: meta?.highlights ?? [],
    category: "ai",
  };
});

const allServices = [...coreServices, ...aiServices];

export function getAllServices() {
  return allServices;
}

export function getServiceBySlug(slug: string) {
  return allServices.find((service) => service.slug === slug);
}

export function getAllServiceSlugs() {
  return allServices.map((service) => service.slug);
}

export function getRelatedServices(slug: string, limit = 3) {
  const current = getServiceBySlug(slug);
  if (!current) return [];

  return allServices
    .filter((service) => service.slug !== slug)
    .sort((a, b) => {
      if (a.category === current.category && b.category !== current.category) return -1;
      if (b.category === current.category && a.category !== current.category) return 1;
      return 0;
    })
    .slice(0, limit);
}
