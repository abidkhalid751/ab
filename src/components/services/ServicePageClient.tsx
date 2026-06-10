"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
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
import type { ServicePage } from "@/lib/services";
import { getRelatedServices } from "@/lib/services";
import { MagneticButton } from "@/components/animations";
import { SectionHeader, StaggerChildren, MotionItem, ScaleReveal } from "@/components/motion";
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

type ServicePageClientProps = {
  service: ServicePage;
};

export function ServicePageClient({ service }: ServicePageClientProps) {
  const Icon = iconMap[service.icon] ?? Megaphone;
  const related = getRelatedServices(service.slug);

  return (
    <>
      <section className="relative overflow-hidden pt-32 pb-20">
        <div className="pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-accent/15 blur-[120px]" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-3xl text-center"
          >
            <div className="mx-auto mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/15">
              <Icon className="text-blue-500" size={28} strokeWidth={1.6} />
            </div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              {service.eyebrow}
            </p>
            <h1 className="mt-4 text-4xl font-bold sm:text-5xl">{service.title}</h1>
            <p className="mt-6 text-lg leading-relaxed text-muted">{service.summary}</p>
          </motion.div>
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl rounded-3xl border border-black/10 bg-white p-8 sm:p-12">
            <h2 className="text-2xl font-bold">Overview</h2>
            <p className="mt-4 text-base leading-relaxed text-muted">{service.description}</p>
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="What You Get"
            title="Key Capabilities"
            description="Everything included in our approach to delivering measurable results."
            align="center"
          />
          <StaggerChildren className="mt-12 grid gap-6 sm:grid-cols-2">
            {service.highlights.map((highlight, i) => (
              <MotionItem key={highlight} variant={i % 2 === 0 ? "left" : "right"}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="flex h-full gap-4 rounded-2xl border border-black/10 bg-white p-6"
                >
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-blue-500" />
                  <p className="text-sm leading-relaxed text-muted">{highlight}</p>
                </motion.div>
              </MotionItem>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section-alt py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              eyebrow="Explore More"
              title="Related Services"
              align="center"
            />
            <StaggerChildren className="mt-12 grid gap-6 sm:grid-cols-3">
              {related.map((item, i) => {
                const RelatedIcon = iconMap[item.icon] ?? Megaphone;
                return (
                  <MotionItem key={item.slug} variant="up">
                    <Link
                      href={`/services/${item.slug}`}
                      className="group flex h-full flex-col rounded-2xl border border-white/60 bg-white/40 p-6 backdrop-blur-xl transition-all duration-300 hover:bg-white/60"
                    >
                      <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10">
                        <RelatedIcon className="text-blue-500" size={20} strokeWidth={1.6} />
                      </div>
                      <h3 className="font-semibold text-gray-900">{item.title}</h3>
                      <p className="mt-2 flex-1 text-sm text-gray-400 transition-colors group-hover:text-gray-500">
                        {item.summary}
                      </p>
                      <span className="mt-4 text-sm font-medium text-blue-500">
                        Learn more →
                      </span>
                    </Link>
                  </MotionItem>
                );
              })}
            </StaggerChildren>
          </div>
        </section>
      )}

      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScaleReveal>
            <div className="relative overflow-hidden rounded-3xl border border-blue-200 bg-gradient-to-br from-blue-50 via-[#f0f0ee] to-[#f0f0ee] p-10 text-center sm:p-16">
              <h2 className="text-2xl font-bold sm:text-3xl">
                Ready to get started with {service.title}?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-muted">
                Tell us about your goals and we&apos;ll craft a strategy tailored to your business.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <MagneticButton href="/contact" icon={<ArrowRight size={18} />}>
                  Get in Touch
                </MagneticButton>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-700 transition-colors hover:text-gray-900"
                >
                  View all services
                  <span className="transition-transform group-hover:translate-x-0.5">→</span>
                </Link>
              </div>
            </div>
          </ScaleReveal>
        </div>
      </section>
    </>
  );
}
