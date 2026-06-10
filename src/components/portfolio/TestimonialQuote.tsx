"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Quote } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

function A({ delay, children, className = "" }: { delay: number; children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function ParallaxImage() {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight;
        const progress = 1 - (rect.top + rect.height) / (vh + rect.height);
        setOffset(Math.max(-100, Math.min(100, (progress - 0.5) * 200)));
        ticking = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div ref={ref} className="mt-12 flex justify-center overflow-hidden">
      <img
        src="https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260330_103804_7aa5494f-4d5b-432e-9dc7-20715275f143.png&w=1280&q=85"
        alt="Creative studio"
        className="w-full max-w-xs rounded-2xl shadow-lg"
        style={{ transform: `translateY(${offset}px)` }}
      />
    </div>
  );
}

export function TestimonialQuote() {
  return (
    <section className="mx-auto max-w-2xl px-6 py-12">
      <A delay={0.1}>
        <Quote className="h-6 w-6 text-slate-900" />
      </A>

      <A delay={0.2} className="mt-6">
        <p className="text-[32px] leading-[1.1] tracking-tight text-[#0D212C] md:text-[40px] lg:text-[44px]">
          &lsquo;We bring <span className="font-serif-accent">enterprise-level</span> thinking to brands that refuse to blend in&rsquo;
        </p>
      </A>

      <A delay={0.3} className="mt-6">
        <p className="text-sm italic text-[#273C46]">Abhoster Team</p>
      </A>

      <A delay={0.4} className="mt-8">
        <div className="flex items-center justify-center gap-8">
          <span className="text-[24px] font-medium text-slate-900">Google</span>
          <span className="text-[24px] font-medium text-slate-900">Meta</span>
          <span className="text-[24px] font-medium text-slate-900">Shopify</span>
        </div>
      </A>

      <A delay={0.5}>
        <ParallaxImage />
      </A>
    </section>
  );
}
