"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { motion, useInView } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

const testimonials = [
  {
    quote: "With very little guidance the team delivered designs that were consistently spot on. Their understanding of brand and user experience is unmatched.",
    name: "Marcus Anderson",
    role: "CEO → Data.storage",
    avatar: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150",
  },
  {
    quote: "Abhoster led the creation of our best fundraising deck to date! The design elevated our pitch and helped us close our seed round successfully.",
    name: "Alex Wu",
    role: "Founder → Nexgate",
    avatar: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150",
  },
  {
    quote: "Working with Abhoster transformed our product vision into something tangible and beautiful. Every detail was thoughtfully considered.",
    name: "James Mitchell",
    role: "VP Product → LaunchPad",
    avatar: "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=150",
  },
  {
    quote: "The design quality exceeded our expectations. They brought clarity to complex problems and delivered a system we could scale with confidence.",
    name: "Rachel Foster",
    role: "Co-founder → Nexus Labs",
    avatar: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150",
  },
  {
    quote: "Incredible work from start to finish. The attention to craft, responsiveness, and strategic thinking made this one of our best partnerships.",
    name: "David Zhang",
    role: "Head of Design → Paradigm Labs",
    avatar: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150",
  },
];

const tripled = [...testimonials, ...testimonials, ...testimonials];

export function TestimonialCarousel() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-60px" });
  const [current, setCurrent] = useState(testimonials.length);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval>>(undefined);

  const cardWidth = 427.5;
  const gap = 24;
  const step = cardWidth + gap;

  const next = useCallback(() => setCurrent((c) => c + 1), []);
  const prev = useCallback(() => setCurrent((c) => c - 1), []);

  useEffect(() => {
    if (paused) return;
    timerRef.current = setInterval(next, 3000);
    return () => clearInterval(timerRef.current);
  }, [paused, next]);

  useEffect(() => {
    if (current >= testimonials.length * 2) {
      const t = setTimeout(() => setCurrent(testimonials.length), 0);
      return () => clearTimeout(t);
    }
    if (current < 0) {
      const t = setTimeout(() => setCurrent(testimonials.length - 1), 0);
      return () => clearTimeout(t);
    }
  }, [current]);

  const needsJump = current >= testimonials.length * 2 || current < 0;

  return (
    <section ref={sectionRef} className="w-full overflow-hidden py-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease }}
        className="mx-auto mb-10 flex max-w-4xl flex-col items-start justify-between gap-6 px-6 md:flex-row md:items-end"
      >
        <h2 className="text-[32px] leading-[1.1] tracking-tight text-[#0D212C] md:text-[40px] lg:text-[44px]">
          What <span className="font-serif-accent">builders</span> say
        </h2>
        <div className="flex items-center gap-2">
          <div className="flex gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-5 w-5 fill-black text-black" />
            ))}
          </div>
          <span className="text-sm font-medium text-[#0D212C]">5/5 average</span>
        </div>
      </motion.div>

      <div
        className="relative"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="flex items-center justify-end gap-3 px-6 pb-6">
          <button
            onClick={prev}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-[#0D212C]/20 transition hover:bg-gray-50 active:scale-95"
            aria-label="Previous"
          >
            <ChevronLeft className="h-5 w-5 text-[#0D212C]" />
          </button>
          <button
            onClick={next}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-[#0D212C]/20 transition hover:bg-gray-50 active:scale-95"
            aria-label="Next"
          >
            <ChevronRight className="h-5 w-5 text-[#0D212C]" />
          </button>
        </div>

        <div className="overflow-hidden px-6">
          <div
            className="flex gap-6"
            style={{
              transform: `translateX(-${current * step}px)`,
              transition: needsJump ? "none" : "transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)",
            }}
          >
            {tripled.map((t, i) => (
              <div
                key={i}
                className="w-[calc(100vw-48px)] shrink-0 rounded-[32px] bg-white px-6 py-8 shadow-[0_4px_16px_rgba(0,0,0,0.08)] md:w-[427.5px] md:rounded-[40px] md:pl-10 md:pr-24"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="mb-4 text-[#0D212C]">
                  <path d="M10 8C10 5.79 8.21 4 6 4C3.79 4 2 5.79 2 8C2 11 4 14 10 18C10 14 10 11 10 8Z" fill="currentColor" />
                  <path d="M22 8C22 5.79 20.21 4 18 4C15.79 4 14 5.79 14 8C14 11 16 14 22 18C22 14 22 11 22 8Z" fill="currentColor" />
                </svg>
                <p className="text-base leading-relaxed text-[#0D212C]">{t.quote}</p>
                <div className="mt-6 flex items-center gap-3">
                  <img src={t.avatar} alt={t.name} className="h-12 w-12 rounded-full object-cover" />
                  <div>
                    <p className="text-sm font-semibold text-[#0D212C]">{t.name}</p>
                    <p className="text-xs text-[#273C46]">→ {t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
