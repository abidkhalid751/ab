"use client";

import { aboutPreview, stats } from "@/lib/content";
import { HoverCard } from "@/components/animations";
import { CountUp, RevealLeft, StaggerChildren, MotionItem } from "@/components/motion";

export function AboutSection() {
  return (
    <section className="relative py-28">
      <div className="section-divider mx-auto mb-24 max-w-7xl" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          <RevealLeft>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-blue-500">
              {aboutPreview.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              {aboutPreview.title}
            </h2>
            <p className="mt-4 text-lg font-medium text-foreground">{aboutPreview.subtitle}</p>
            <p className="mt-4 leading-relaxed text-muted">{aboutPreview.description}</p>
            <a
              href="/about"
              className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-blue-500 transition-colors hover:text-blue-600"
            >
              Learn more about us →
            </a>
          </RevealLeft>

          <StaggerChildren className="grid gap-6 sm:grid-cols-3">
            {stats.map((stat) => (
              <MotionItem key={stat.label} variant="scale">
                <HoverCard>
                  <div className="gradient-border rounded-2xl p-6 text-center transition-shadow hover:shadow-lg hover:shadow-accent/10">
                  <p className="text-4xl font-bold gradient-text">
                    <CountUp value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-muted">{stat.label}</p>
                  </div>
                </HoverCard>
              </MotionItem>
            ))}
          </StaggerChildren>
        </div>
      </div>
    </section>
  );
}
