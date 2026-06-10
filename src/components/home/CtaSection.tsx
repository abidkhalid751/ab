"use client";

import { motion } from "framer-motion";
import { MagneticButton } from "@/components/animations";
import { ArrowRight } from "lucide-react";
import { ScaleReveal } from "@/components/motion";

export function CtaSection() {
  return (
    <section className="py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScaleReveal>
          <motion.div
            whileInView={{ scale: [0.97, 1] }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-3xl border border-blue-200 bg-gradient-to-br from-blue-50 via-[#f0f0ee] to-[#f0f0ee] p-10 sm:p-16"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-dashed border-accent/20"
            />
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />
            <div className="relative max-w-2xl">
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-blue-500">
                Any Questions?
              </p>
              <h2 className="mt-3 text-3xl font-bold text-foreground sm:text-5xl">
                Let&apos;s Talk
              </h2>
              <p className="mt-4 text-muted">
                Get exclusive insights, trends, and strategies delivered straight to your inbox.
                Ready to transform your digital presence? Let&apos;s create something amazing together.
              </p>
              <div className="mt-8">
                <MagneticButton
                  href="/contact"
                  icon={<ArrowRight size={18} />}
                >
                  Contact Us
                </MagneticButton>
              </div>
            </div>
          </motion.div>
        </ScaleReveal>
      </div>
    </section>
  );
}
