"use client";

import { whyChooseUs } from "@/lib/content";
import { HoverCard } from "@/components/animations";
import { SectionHeader, StaggerChildren, MotionItem } from "@/components/motion";
import { BarChart3, Lightbulb, ShieldCheck } from "lucide-react";

const icons = [BarChart3, Lightbulb, ShieldCheck];

export function WhyChooseSection() {
  return (
    <section className="relative overflow-hidden py-28">
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.08),transparent_60%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Why Choose Us" title="Your Growth is Our Mission" />

        <StaggerChildren className="mt-16 grid gap-8 md:grid-cols-3">
          {whyChooseUs.map((item, i) => {
            const Icon = icons[i];
            return (
              <MotionItem key={item.title} variant="scale">
                <HoverCard className="h-full">
                  <div className="group flex h-full flex-col rounded-2xl border border-white/50 bg-white/30 p-8 backdrop-blur-xl transition-all duration-300 hover:bg-white/50">
                    <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10">
                      <Icon className="text-blue-500" size={22} strokeWidth={1.6} />
                    </div>
                    <h3 className="text-lg font-semibold tracking-tight text-gray-900">
                      {item.title}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-400 transition-colors duration-300 group-hover:text-gray-500">
                      {item.description}
                    </p>
                  </div>
                </HoverCard>
              </MotionItem>
            );
          })}
        </StaggerChildren>
      </div>
    </section>
  );
}
