"use client";

import { motion, useSpring, useMotionValue } from "framer-motion";
import { useRef, type MouseEvent, type ReactNode } from "react";
import clsx from "clsx";
import { useReducedMotion } from "./useReducedMotion";

type HoverCardProps = {
  children: ReactNode;
  className?: string;
};

export function HoverCard({ children, className }: HoverCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const rotateXVal = useMotionValue(0);
  const rotateYVal = useMotionValue(0);
  const rotateX = useSpring(rotateXVal, { stiffness: 300, damping: 30 });
  const rotateY = useSpring(rotateYVal, { stiffness: 300, damping: 30 });

  function handleMove(e: MouseEvent<HTMLDivElement>) {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    rotateXVal.set((e.clientY - cy) / 40);
    rotateYVal.set((cx - e.clientX) / 40);
  }

  function handleLeave() {
    rotateXVal.set(0);
    rotateYVal.set(0);
  }

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 400, damping: 28 }}
      className={clsx("group relative", className)}
    >
      <div className="relative">{children}</div>
    </motion.div>
  );
}
