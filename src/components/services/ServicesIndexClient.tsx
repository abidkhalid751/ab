"use client";

import Link from "next/link";
import {
  Bot,
  Code,
  Mail,
  Megaphone,
  MessageCircle,
  MonitorSmartphone,
  Palette,
  Search,
  Server,
  Share2,
  Target,
  type LucideIcon,
} from "lucide-react";
import { motion } from "framer-motion";
import type { ServicePage } from "@/lib/services";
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
  "message-circle": MessageCircle,
  bot: Bot,
  mail: Mail,
  "monitor-smartphone": MonitorSmartphone,
};

type ServicesIndexClientProps = {
  coreServices: ServicePage[];
  aiServices: ServicePage[];
};

export function ServicesIndexClient({ coreServices, aiServices }: ServicesIndexClientProps) {
  return (
    <>
      <section className="relative overflow-hidden pt-32 pb-16">
        <div className="pointer-events-none absolute -right-32 top-20 h-96 w-96 rounded-full bg-accent/15 blur-[120px]" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-3xl text-center"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Services</p>
            <h1 className="mt-4 text-4xl font-bold sm:text-5xl">Solutions We Offer</h1>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              Data-driven marketing, creative design, web development, and AI automation—everything
              your brand needs to grow online.
            </p>
          </motion.div>
        </div>
      </section>

      <ServiceGrid
        eyebrow="Core Services"
        title="Digital Marketing & Creative"
        services={coreServices}
      />

      <section className="pb-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="AI Solutions"
            title="Marketing Powered by AI"
            description="Automate customer conversations, streamline outreach, and build smarter digital experiences."
            align="center"
          />
          <StaggerChildren className="mt-12 grid gap-6 sm:grid-cols-2">
            {aiServices.map((service, i) => (
              <ServiceCard key={service.slug} service={service} variant={i % 2 === 0 ? "left" : "right"} />
            ))}
          </StaggerChildren>
        </div>
      </section>
    </>
  );
}

function ServiceGrid({
  eyebrow,
  title,
  services,
}: {
  eyebrow: string;
  title: string;
  services: ServicePage[];
}) {
  return (
    <section className="pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow={eyebrow} title={title} align="center" />
        <StaggerChildren className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <ServiceCard
              key={service.slug}
              service={service}
              variant={i % 3 === 0 ? "left" : i % 3 === 1 ? "up" : "right"}
            />
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}

function ServiceCard({
  service,
  variant,
}: {
  service: ServicePage;
  variant: "left" | "up" | "right";
}) {
  const Icon = iconMap[service.icon] ?? Megaphone;

  return (
    <MotionItem variant={variant}>
      <HoverCard className="h-full">
        <Link
          href={`/services/${service.slug}`}
          className="group flex h-full flex-col rounded-2xl border border-white/50 bg-white/30 p-6 backdrop-blur-xl transition-all duration-300 hover:bg-white/50 sm:p-7"
        >
          <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10">
            <Icon className="text-blue-500" size={22} strokeWidth={1.6} />
          </div>
          <h3 className="text-lg font-semibold tracking-tight text-gray-900">{service.title}</h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-400 transition-colors duration-300 group-hover:text-gray-500">
            {service.summary}
          </p>
          <span className="mt-4 text-sm font-medium text-blue-500">Learn more →</span>
        </Link>
      </HoverCard>
    </MotionItem>
  );
}
