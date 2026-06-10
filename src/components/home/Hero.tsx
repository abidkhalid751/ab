"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { HERO_VIDEO_URL } from "@/lib/constants";
import { hero } from "@/lib/content";

const ease = [0.22, 1, 0.36, 1] as const;

const headline = `${hero.headline.line1} ${hero.headline.line2} ${hero.headline.line3}`;

export function Hero() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-[#f0f0ee]">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
        src={HERO_VIDEO_URL}
      />

      <div className="relative z-10 flex min-h-[100svh] flex-col">
        <div className="flex flex-1 items-end px-6 pb-10 sm:px-12 sm:pb-16 md:px-20 lg:px-28 lg:pb-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
            className="max-w-md"
          >
            <Link
              href="/#services"
              className="group mb-3 inline-flex items-center gap-1.5 text-[11.5px] font-medium text-blue-500 transition-colors hover:text-blue-600"
            >
              {hero.badge}
              <span className="inline-block transition-transform duration-200 group-hover:translate-x-0.5">
                →
              </span>
            </Link>

            <h1 className="mb-3 text-[1.5rem] font-medium leading-[1.15] tracking-tight text-gray-900 sm:text-[1.75rem] md:max-w-lg md:text-[2rem]">
              {headline}
            </h1>

            <p className="mb-3 max-w-sm text-[13px] font-normal text-gray-400">{hero.description}</p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="#services"
                className="group inline-flex items-center gap-2 rounded-full border border-blue-400 px-5 py-2.5 text-[13px] font-medium text-blue-500 transition-all duration-200 hover:border-blue-500 hover:bg-blue-500 hover:text-white"
              >
                {hero.ctaPrimary}
                <span className="transition-transform duration-200 group-hover:translate-x-0.5">→</span>
              </Link>
              <Link
                href="/contact"
                className="group inline-flex items-center gap-1.5 text-[13px] font-medium text-gray-700 transition-colors hover:text-gray-900"
              >
                {hero.ctaSecondary}
                <span className="transition-transform duration-200 group-hover:translate-x-0.5">→</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
