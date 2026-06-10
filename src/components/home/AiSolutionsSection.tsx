"use client";

import Link from "next/link";
import { aiMarketingServices } from "@/lib/content";
import { HoverCard } from "@/components/animations";
import { SectionHeader, StaggerChildren, MotionItem } from "@/components/motion";
import { Bot, MessageCircle, Mail, MonitorSmartphone, ArrowUpRight } from "lucide-react";

const icons = [MessageCircle, Bot, Mail, MonitorSmartphone];

export function AiSolutionsSection() {
  return (
    <section className="relative overflow-hidden py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-blue-100/30 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-end gap-12 lg:grid-cols-2 lg:gap-16">
          <SectionHeader
            eyebrow="AI Solutions"
            title="Marketing Powered by AI"
            description="Automate customer conversations, streamline outreach, and build smarter digital experiences—without sacrificing the human touch."
            align="left"
          />

          <div className="flex justify-start lg:justify-end">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:border-black/20 hover:bg-gray-50"
            >
              Explore AI services
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>

        <StaggerChildren className="mt-12 grid gap-6 sm:grid-cols-2">
          {aiMarketingServices.map((service, i) => {
            const Icon = icons[i];
            return (
              <MotionItem key={service.id} variant={i % 2 === 0 ? "left" : "right"}>
                <HoverCard className="h-full">
                  <Link
                    href={`/services/${service.id}`}
                    className="group flex h-full gap-5 rounded-2xl border border-white/50 bg-white/30 p-6 backdrop-blur-xl transition-all duration-300 hover:bg-white/50"
                  >
                    <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/10">
                      <Icon className="text-blue-500" size={20} strokeWidth={1.6} />
                    </div>
                    <div>
                      <h3 className="font-semibold tracking-tight text-gray-900">{service.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-gray-400 transition-colors duration-300 group-hover:text-gray-500">
                        {service.description}
                      </p>
                      <span className="mt-3 inline-block text-sm font-medium text-blue-500">
                        Learn more →
                      </span>
                    </div>
                  </Link>
                </HoverCard>
              </MotionItem>
            );
          })}
        </StaggerChildren>
      </div>
    </section>
  );
}
