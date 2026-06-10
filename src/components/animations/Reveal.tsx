"use client";

import { motion, useInView, type Variants } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { DURATION, EASE, REVEAL_Y } from "./config";
import { useReducedMotion } from "./useReducedMotion";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
  as?: "div" | "section";
};

export function Reveal({
  children,
  className,
  delay = 0,
  y = REVEAL_Y,
  once = true,
  as = "div",
}: RevealProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once, margin: "-80px" });
  const reduced = useReducedMotion();

  if (reduced) {
    if (as === "section") return <section className={className}>{children}</section>;
    return <div className={className}>{children}</div>;
  }

  const props = {
    ref,
    initial: { opacity: 0, y },
    animate: inView ? { opacity: 1, y: 0 } : { opacity: 0, y },
    transition: { duration: DURATION.slow, delay, ease: EASE },
    className,
  };

  if (as === "section") return <motion.section {...props}>{children}</motion.section>;
  return <motion.div {...props}>{children}</motion.div>;
}

export function StaggerReveal({
  children,
  className,
  stagger = 0.1,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduced = useReducedMotion();

  const container: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: stagger, delayChildren: 0.06 } },
  };

  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      ref={ref}
      variants={container}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduced = useReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: REVEAL_Y },
        visible: { opacity: 1, y: 0, transition: { duration: DURATION.slow, ease: EASE } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionReveal({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <Reveal as="section" className={className} y={32}>
      {children}
    </Reveal>
  );
}
