"use client";

import {
  Megaphone,
  Search,
  MessageCircle,
  Phone,
  Mail,
  Globe,
  MapPin,
  MonitorSmartphone,
  Video,
  Palette,
  Share2,
  Sparkles,
  Bot,
  type LucideIcon,
} from "lucide-react";

type ServiceItem = {
  label: string;
  icon: LucideIcon;
  featured?: boolean;
};

const services: ServiceItem[] = [
  { label: "Google Ads", icon: Megaphone, featured: true },
  { label: "Meta Ads", icon: Share2, featured: true },
  { label: "AI Solutions", icon: Sparkles, featured: true },
  { label: "WhatsApp Chatbot", icon: MessageCircle },
  { label: "AI Calling Agent", icon: Phone },
  { label: "AI Email Management", icon: Mail },
  { label: "AEO", icon: Bot },
  { label: "GEO", icon: MapPin },
  { label: "SEO", icon: Search },
  { label: "Video Editing", icon: Video },
  { label: "AI Website Design", icon: MonitorSmartphone },
  { label: "Social Media Marketing", icon: Globe },
  { label: "Graphics Designing", icon: Palette },
];

function ServicePill({ item }: { item: ServiceItem }) {
  return (
    <div
      className={`group flex shrink-0 items-center gap-2.5 rounded-full px-5 py-2.5 transition-all duration-300 ${
        item.featured
          ? "border border-blue-200/60 bg-white/70 shadow-sm hover:border-black/10 hover:shadow-md"
          : "border border-black/[0.04] bg-white/50 hover:border-black/10 hover:bg-white/70"
      }`}
    >
      <item.icon
        size={16}
        strokeWidth={1.8}
        className={`shrink-0 transition-colors duration-300 ${
          item.featured
            ? "text-blue-500 group-hover:text-blue-600"
            : "text-gray-400 group-hover:text-gray-600"
        }`}
      />
      <span
        className={`whitespace-nowrap text-[13px] font-medium transition-colors duration-300 ${
          item.featured
            ? "text-gray-800 group-hover:text-gray-900"
            : "text-gray-500 group-hover:text-gray-700"
        }`}
      >
        {item.label}
      </span>
    </div>
  );
}

export function LogoMarquee() {
  const row1 = services.slice(0, 7);
  const row2 = services.slice(7);

  return (
    <section className="relative overflow-hidden py-14 sm:py-20">
      {/* subtle top divider */}
      <div className="pointer-events-none mx-auto mb-10 h-px max-w-lg bg-gradient-to-r from-transparent via-black/8 to-transparent sm:mb-14" />

      <p className="mb-8 text-center text-[11px] font-medium uppercase tracking-[0.25em] text-gray-400 sm:mb-10">
        Solutions we deliver
      </p>

      {/* Row 1 — scrolls left */}
      <div className="marquee-container relative mb-4">
        <div className="marquee-fade" />
        <div className="marquee-track">
          <div className="marquee-scroll">
            {[...row1, ...row1].map((item, i) => (
              <ServicePill key={`r1-${i}`} item={item} />
            ))}
          </div>
          <div className="marquee-scroll" aria-hidden>
            {[...row1, ...row1].map((item, i) => (
              <ServicePill key={`r1d-${i}`} item={item} />
            ))}
          </div>
        </div>
      </div>

      {/* Row 2 — scrolls right */}
      <div className="marquee-container relative">
        <div className="marquee-fade" />
        <div className="marquee-track marquee-reverse">
          <div className="marquee-scroll">
            {[...row2, ...row2].map((item, i) => (
              <ServicePill key={`r2-${i}`} item={item} />
            ))}
          </div>
          <div className="marquee-scroll" aria-hidden>
            {[...row2, ...row2].map((item, i) => (
              <ServicePill key={`r2d-${i}`} item={item} />
            ))}
          </div>
        </div>
      </div>

      {/* bottom divider */}
      <div className="pointer-events-none mx-auto mt-10 h-px max-w-lg bg-gradient-to-r from-transparent via-black/8 to-transparent sm:mt-14" />
    </section>
  );
}
