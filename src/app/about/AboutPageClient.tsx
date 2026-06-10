"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Handshake, Lightbulb, Sparkles, Users, ChevronDown } from "lucide-react";
import { aboutPage } from "@/lib/content";
import {
  SectionHeader,
  StaggerChildren,
  MotionItem,
  RevealLeft,
  ScaleReveal,
} from "@/components/motion";

const pillarIcons = [Sparkles, Lightbulb, Users, Handshake];

export default function AboutPageClient() {
  return (
    <>
      <PageHero />
      <Pillars />
      <PartnerBlock />
      <ValuesGrid />
      <FaqSection />
      <CtaBanner />
    </>
  );
}

function PageHero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20">
      <div className="pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-accent/15 blur-[120px]" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">About Us</p>
          <h1 className="mt-4 text-4xl font-bold sm:text-5xl">
            {aboutPage.hero.title}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted">{aboutPage.hero.description}</p>
        </motion.div>
      </div>
    </section>
  );
}

function Pillars() {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <StaggerChildren className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {aboutPage.pillars.map((pillar, i) => {
            const Icon = pillarIcons[i];
            return (
              <MotionItem key={pillar.title} variant="scale">
                <motion.div whileHover={{ y: -6 }} className="glass rounded-2xl p-6 text-center">
                  <div className="mx-auto mb-4 inline-flex rounded-xl bg-accent/20 p-3">
                    <Icon className="text-accent" size={22} />
                  </div>
                  <h2 className="font-semibold">{pillar.title}</h2>
                </motion.div>
              </MotionItem>
            );
          })}
        </StaggerChildren>
      </div>
    </section>
  );
}

function PartnerBlock() {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealLeft>
          <div className="gradient-border rounded-3xl p-8 sm:p-12">
            <h2 className="text-2xl font-bold sm:text-3xl">
              {aboutPage.partner.title}
            </h2>
            <p className="mt-4 max-w-3xl leading-relaxed text-muted">{aboutPage.partner.description}</p>
          </div>
        </RevealLeft>
      </div>
    </section>
  );
}

function ValuesGrid() {
  const blocks = [aboutPage.values, aboutPage.mission, aboutPage.vision, aboutPage.goal];

  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <StaggerChildren className="grid gap-6 md:grid-cols-2">
          {blocks.map((block) => (
            <MotionItem key={block.title} variant="up">
              <motion.div
                whileHover={{ borderColor: "rgba(59,130,246,0.4)" }}
                className="h-full rounded-2xl border border-black/10 bg-white p-8 transition"
              >
                <h3 className="text-xl font-semibold">{block.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-muted">{block.text}</p>
              </motion.div>
            </MotionItem>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}

function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="FAQ" title="Frequently Asked Questions" align="center" />
        <ul className="mt-12 space-y-3">
          {aboutPage.faqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              <motion.li
                key={faq.q}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.05 }}
                className="overflow-hidden rounded-2xl border border-black/10 bg-white"
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left text-sm font-semibold"
                >
                  {faq.q}
                  <ChevronDown
                    size={18}
                    className={`shrink-0 text-muted transition ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <p className="border-t border-black/10 px-6 py-4 text-sm leading-relaxed text-muted">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function CtaBanner() {
  return (
    <section className="pb-24">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <ScaleReveal>
          <h2 className="text-2xl font-bold sm:text-3xl">
            Transform Your Business with Abhoster
          </h2>
          <p className="mt-4 text-muted">
            Take your digital marketing to the next level with data-driven strategies and innovative solutions.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex rounded-full bg-accent px-8 py-3.5 text-sm font-semibold text-white transition hover:scale-105 hover:bg-accent-secondary"
          >
            Venture Expedition →
          </Link>
        </ScaleReveal>
      </div>
    </section>
  );
}
