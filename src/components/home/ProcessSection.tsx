"use client";

import { processSteps } from "@/lib/content";
import { HoverCard } from "@/components/animations";
import { SectionHeader, StaggerChildren, MotionItem } from "@/components/motion";

export function ProcessSection() {
  return (
    <section id="process" className="section-alt py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="What We Do"
          title="Simple Steps to Digital Success"
        />

        <StaggerChildren className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, i) => (
            <MotionItem key={step.step} variant="up">
              <HoverCard className="h-full">
                <div className="group relative h-full overflow-hidden rounded-2xl border border-black/10 bg-white p-6 transition hover:border-black/20">
                <span className="relative text-4xl font-bold text-black/10 transition group-hover:text-black/20">
                  {step.step}
                </span>
                <h3 className="relative mt-4 text-lg font-semibold">
                  {step.title}
                </h3>
                <p className="relative mt-3 text-sm leading-relaxed text-muted">{step.description}</p>
                {i < processSteps.length - 1 && (
                  <div className="absolute -right-3 top-1/2 hidden h-px w-6 bg-accent/40 lg:block" />
                )}
                </div>
              </HoverCard>
            </MotionItem>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}
