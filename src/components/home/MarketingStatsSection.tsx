"use client";

import { stats } from "@/lib/content";
import { SectionHeader, StaggerChildren, MotionItem } from "@/components/motion";

export function MarketingStatsSection() {
  return (
    <section className="section-alt py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Proven Results"
          title="Numbers That Matter"
          description="Real metrics from real campaigns—transparency and performance at the core of everything we do."
          align="center"
        />

        <StaggerChildren className="mt-12 grid gap-6 sm:grid-cols-3">
          {stats.map((stat) => (
            <MotionItem key={stat.label} variant="scale">
              <div className="rounded-2xl border border-white/60 bg-white/40 p-8 text-center backdrop-blur-xl">
                <p className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
                  {stat.value}
                  <span className="text-blue-500">{stat.suffix}</span>
                </p>
                <p className="mt-2 text-sm text-gray-400">{stat.label}</p>
              </div>
            </MotionItem>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}
