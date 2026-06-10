"use client";

import { useRef, useCallback, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";

const ease = [0.22, 1, 0.36, 1] as const;

const trailImages = [
  "https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif",
  "https://motionsites.ai/assets/hero-portfolio-cosmic-preview-BpvWJ3Nc.gif",
  "https://motionsites.ai/assets/hero-velorah-preview-CJNTtbpd.gif",
  "https://motionsites.ai/assets/hero-asme-preview-B_nGDnTP.gif",
  "https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif",
  "https://motionsites.ai/assets/hero-aethera-preview-DknSlcTa.gif",
];

type Trail = { id: number; x: number; y: number; rotation: number; src: string };

export function PartnerSection() {
  const ref = useRef(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [trails, setTrails] = useState<Trail[]>([]);
  const lastSpawn = useRef(0);
  const counter = useRef(0);

  const handleMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const now = Date.now();
    if (now - lastSpawn.current < 80) return;
    lastSpawn.current = now;

    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;

    const id = counter.current++;
    const trail: Trail = {
      id,
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      rotation: Math.random() * 20 - 10,
      src: trailImages[id % trailImages.length],
    };

    setTrails((prev) => [...prev, trail]);
    setTimeout(() => setTrails((prev) => prev.filter((t) => t.id !== id)), 1000);
  }, []);

  return (
    <section className="w-full px-6 py-12">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease }}
      >
        <div
          ref={containerRef}
          onMouseMove={handleMove}
          className="relative mx-auto max-w-7xl overflow-hidden rounded-[40px] bg-white py-48 shadow-[0_4px_16px_rgba(0,0,0,0.04)]"
        >
          {trails.map((t) => (
            <img
              key={t.id}
              src={t.src}
              alt=""
              className="pointer-events-none absolute h-20 w-28 rounded-lg object-cover opacity-0 animate-[fadeOut_1s_ease-out_forwards]"
              style={{
                left: t.x - 56,
                top: t.y - 40,
                transform: `rotate(${t.rotation}deg)`,
                animation: "trailFade 1s ease-out forwards",
              }}
            />
          ))}

          <div className="relative flex flex-col items-center text-center">
            <h2 className="font-serif-accent text-[48px] tracking-tight text-[#0D212C] md:text-[64px] lg:text-[80px]">
              Partner with us
            </h2>
            <div className="mt-12">
              <Link
                href="/contact"
                className="btn-primary-studio inline-flex items-center gap-3 rounded-full bg-[#051A24] px-7 py-3 text-sm font-medium text-white transition hover:bg-[#0D212C] active:scale-[0.97]"
              >
                <img
                  src="https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100"
                  alt=""
                  className="h-10 w-10 rounded-full object-cover"
                />
                Start chat with Abhoster
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
