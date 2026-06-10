"use client";

import { marketingCategories } from "@/lib/content";
import { HoverCard } from "@/components/animations";
import { SectionHeader, StaggerChildren, MotionItem } from "@/components/motion";
import { Megaphone, Search, Share2 } from "lucide-react";

const icons = [Megaphone, Search, Share2];

export function MarketingCategoriesSection() {
  return (
    <section className="section-alt relative py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Marketing Services"
          title="Full-Stack Digital Growth"
          description="From paid ads to AI automation—we cover every channel your brand needs to reach, engage, and convert customers at scale."
        />

        <StaggerChildren className="mt-16 grid gap-8 lg:grid-cols-3">
          {marketingCategories.map((category, i) => {
            const Icon = icons[i];
            return (
              <MotionItem key={category.id} variant="up">
                <HoverCard className="h-full">
                  <div className="group flex h-full flex-col rounded-2xl border border-white/60 bg-white/40 p-8 backdrop-blur-xl transition-all duration-300 hover:bg-white/60">
                    <div className="mb-6 flex items-start justify-between">
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10">
                        <Icon className="text-blue-500" size={22} strokeWidth={1.6} />
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-blue-500">{category.stat}</p>
                        <p className="text-[11px] text-gray-400">{category.statLabel}</p>
                      </div>
                    </div>

                    <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-blue-500">
                      {category.subtitle}
                    </p>
                    <h3 className="mt-2 text-xl font-semibold tracking-tight text-gray-900">
                      {category.title}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-400 transition-colors duration-300 group-hover:text-gray-500">
                      {category.description}
                    </p>

                    <ul className="mt-6 space-y-2.5 border-t border-black/[0.04] pt-5">
                      {category.highlights.map((item) => (
                        <li key={item} className="flex items-center gap-2.5 text-sm text-gray-500">
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                          {item}
                        </li>
                      ))}
                    </ul>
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
