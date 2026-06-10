"use client";

import Link from "next/link";
import {
  Code,
  Megaphone,
  Palette,
  Search,
  Server,
  Share2,
  Target,
  type LucideIcon,
} from "lucide-react";
import { services } from "@/lib/content";
import { HoverCard } from "@/components/animations";
import { SectionHeader, StaggerChildren, MotionItem } from "@/components/motion";

const iconMap: Record<string, LucideIcon> = {
  megaphone: Megaphone,
  search: Search,
  share2: Share2,
  target: Target,
  palette: Palette,
  code: Code,
  server: Server,
};

export function ServicesSection() {
  const primary = services.filter((s) => !("secondary" in s && s.secondary));

  return (
    <section id="services" className="relative overflow-hidden py-28">
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(59,130,246,0.06),transparent_60%)]"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="What We Do"
          title="Solutions We Offer"
          description="We don't just promise growth—we prove it. Explore how ABHOSTER's data-driven marketing solutions have helped brands increase visibility, boost sales, and achieve record-breaking ROI."
        />

        <StaggerChildren className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {primary.map((service, i) => {
            const Icon = iconMap[service.icon] ?? Megaphone;
            return (
              <MotionItem key={service.id} variant={i % 3 === 0 ? "left" : i % 3 === 1 ? "up" : "right"}>
                <ServiceCard service={service} Icon={Icon} />
              </MotionItem>
            );
          })}
        </StaggerChildren>
      </div>
    </section>
  );
}

function ServiceCard({
  service,
  Icon,
}: {
  service: (typeof services)[number];
  Icon: LucideIcon;
}) {
  return (
    <HoverCard className="h-full">
      <Link
        href={`/services/${service.id}`}
        className="group flex h-full flex-col rounded-2xl border border-white/50 bg-white/30 p-6 backdrop-blur-xl transition-all duration-300 hover:bg-white/50 sm:p-7"
      >
        <div
          className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl ${
            service.featured ? "bg-blue-500/15" : "bg-blue-500/10"
          }`}
        >
          <Icon className="text-blue-500" size={22} strokeWidth={1.6} />
        </div>
        <h3 className="text-lg font-semibold tracking-tight text-gray-900">{service.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-gray-400 transition-colors duration-300 group-hover:text-gray-500">
          {service.summary}
        </p>
        <ul className="mt-4 space-y-2 border-t border-black/[0.04] pt-4">
          {service.highlights.map((h) => (
            <li key={h} className="flex gap-2 text-xs text-gray-400">
              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-blue-500" />
              {h}
            </li>
          ))}
        </ul>
        <span className="mt-4 text-sm font-medium text-blue-500">Learn more →</span>
      </Link>
    </HoverCard>
  );
}
