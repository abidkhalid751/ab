"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonials } from "@/lib/content";
import { SectionHeader, ScaleReveal } from "@/components/motion";

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const current = testimonials[index];

  const next = () => setIndex((i) => (i + 1) % testimonials.length);
  const prev = () => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="section-alt relative overflow-hidden py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(59,130,246,0.06),transparent_50%)]"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="What Clients Say"
          title="Words That Drive Us Forward"
        />

        <ScaleReveal className="mx-auto mt-16 max-w-3xl">
          <div className="relative rounded-3xl border border-black/10 bg-white p-8 shadow-lg shadow-black/5 sm:p-12">
            <Quote className="text-accent" size={40} />
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={current.name}
                initial={{ opacity: 0, x: 40, filter: "blur(4px)" }}
                animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, x: -40, filter: "blur(4px)" }}
                transition={{ duration: 0.45 }}
                className="mt-6 text-lg leading-relaxed text-foreground sm:text-xl"
              >
                &ldquo;{current.quote}&rdquo;
              </motion.blockquote>
            </AnimatePresence>
            <footer className="mt-8 flex items-center justify-between">
              <motion.div
                key={current.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
              >
                <p className="font-semibold">{current.name}</p>
                <p className="text-sm text-muted">{current.role}</p>
              </motion.div>
              <div className="flex gap-2">
                <motion.button
                  type="button"
                  onClick={prev}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="rounded-full border border-black/15 p-2 transition hover:border-black/30 hover:bg-black/5"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft size={20} />
                </motion.button>
                <motion.button
                  type="button"
                  onClick={next}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="rounded-full border border-black/15 p-2 transition hover:border-black/30 hover:bg-black/5"
                  aria-label="Next testimonial"
                >
                  <ChevronRight size={20} />
                </motion.button>
              </div>
            </footer>
            <div className="mt-6 flex justify-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all ${i === index ? "w-8 bg-accent" : "w-1.5 bg-black/15"}`}
                />
              ))}
            </div>
          </div>
        </ScaleReveal>
      </div>
    </section>
  );
}
