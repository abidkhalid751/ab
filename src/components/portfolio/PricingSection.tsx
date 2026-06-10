"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";

const ease = [0.22, 1, 0.36, 1] as const;

export function PricingSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section ref={ref} className="w-full px-6 py-12">
      <div className="mx-auto grid max-w-4xl grid-cols-1 gap-8 md:grid-cols-2 md:ml-auto">
        {/* Dark card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1, ease }}
          className="rounded-[40px] bg-[#051A24] pb-10 pl-10 pr-10 pt-3 shadow-[inset_0_2px_4px_rgba(255,255,255,0.06)] md:pr-24"
        >
          <div className="pt-8">
            <h3 className="text-[22px] font-medium text-[#F6FCFF]">Monthly Partnership</h3>
            <p className="mt-3 text-sm leading-relaxed text-[#E0EBF0]">
              A dedicated creative &amp; marketing team.
              <br />
              You work directly with Abhoster.
            </p>
            <div className="mt-6">
              <span className="text-2xl font-semibold text-[#F6FCFF]">$2,000</span>
              <p className="mt-1 text-sm text-[#E0EBF0]/60">Monthly</p>
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full bg-white px-6 py-2.5 text-sm font-medium text-[#051A24] transition hover:bg-gray-100 active:scale-[0.97]"
              >
                Start a chat
              </Link>
              <Link
                href="/#process"
                className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-2.5 text-sm font-medium text-white transition hover:bg-white/10 active:scale-[0.97]"
              >
                How it works
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Light card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease }}
          className="rounded-[40px] bg-white pb-10 pl-10 pr-10 pt-3 shadow-[0_4px_16px_rgba(0,0,0,0.08)] md:pr-24"
        >
          <div className="pt-8">
            <h3 className="text-[22px] font-medium text-[#0D212C]">Custom Project</h3>
            <p className="mt-3 text-sm leading-relaxed text-[#051A24]/70">
              Fixed scope, fixed timeline.
              <br />
              Same team, same standards.
            </p>
            <div className="mt-6">
              <span className="text-2xl font-semibold text-[#0D212C]">$5,000</span>
              <p className="mt-1 text-sm text-[#051A24]/40">Minimum</p>
            </div>
            <div className="mt-6">
              <Link
                href="/contact"
                className="btn-secondary-studio inline-flex items-center justify-center rounded-full bg-white px-6 py-2.5 text-sm font-medium text-[#051A24] transition hover:bg-gray-50 active:scale-[0.97]"
              >
                Start a chat
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
