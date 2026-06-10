"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const ease = [0.22, 1, 0.36, 1] as const;

function A({ delay, children, className = "" }: { delay: number; children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay, ease }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function PortfolioHero() {
  return (
    <section className="flex flex-col items-center px-6 pt-28 md:pt-32">
      <div className="max-w-[440px] text-center">
        <A delay={0.1}>
          <p className="font-serif-accent text-[32px] font-semibold tracking-tight text-[#051A24] md:text-[40px] lg:text-[44px]">
            Abhoster
          </p>
        </A>

        <A delay={0.2}>
          <p className="mb-2 font-mono text-xs text-[#051A24] md:text-sm">
            The creative studio behind your growth
          </p>
        </A>

        <A delay={0.3}>
          <h1 className="whitespace-nowrap text-[32px] leading-[1.1] tracking-tight text-[#0D212C] md:text-[40px] lg:text-[44px]">
            Build the <span className="font-serif-accent">next wave,</span>
            <br />
            the <span className="font-serif-accent">bold way.</span>
          </h1>
        </A>

        <A delay={0.4}>
          <div className="mt-5 flex flex-col gap-6 text-sm leading-relaxed text-[#051A24] md:mt-6 md:text-base">
            <p>
              We craft data-driven marketing strategies and AI-powered solutions used by brands worldwide. Abhoster was built to bring enterprise-level thinking to innovators shaping what comes next.
            </p>
            <p>
              The studio is deliberately focused. We guide the creative vision on every project, backed by a veteran team that moves fast without cutting corners.
            </p>
            <p>Projects start at $2,000 per month.</p>
          </div>
        </A>

        <A delay={0.5}>
          <div className="mt-5 flex flex-col items-center gap-3 sm:flex-row sm:justify-center md:mt-6 md:gap-4">
            <Link
              href="/contact"
              className="btn-primary-studio inline-flex items-center justify-center rounded-full bg-[#051A24] px-7 py-3 text-sm font-medium text-white transition-all hover:bg-[#0D212C] active:scale-[0.97]"
            >
              Start a chat
            </Link>
            <Link
              href="#projects"
              className="btn-secondary-studio inline-flex items-center justify-center rounded-full bg-white px-7 py-3 text-sm font-medium text-[#051A24] transition-all hover:bg-gray-50 active:scale-[0.97]"
            >
              View projects
            </Link>
          </div>
        </A>
      </div>
    </section>
  );
}
