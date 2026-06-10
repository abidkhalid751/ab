"use client";

import Link from "next/link";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef, useState, type MouseEvent, type ReactNode } from "react";
import clsx from "clsx";
import { useReducedMotion } from "./useReducedMotion";

type MagneticButtonProps = {
  href: string;
  children: ReactNode;
  className?: string;
  icon?: ReactNode;
  size?: "sm" | "md" | "lg";
};

export function MagneticButton({ href, children, className, icon, size = "md" }: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduced = useReducedMotion();
  const [ripples, setRipples] = useState<{ x: number; y: number; id: number }[]>([]);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 350, damping: 22 });
  const springY = useSpring(y, { stiffness: 350, damping: 22 });

  const sizes = {
    sm: "px-5 py-2 text-[13px]",
    md: "px-5 py-2.5 text-[13px]",
    lg: "px-6 py-3 text-[14px]",
  };

  function handleMove(e: MouseEvent) {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left - rect.width / 2) * 0.25);
    y.set((e.clientY - rect.top - rect.height / 2) * 0.25);
  }

  function handleLeave() {
    x.set(0);
    y.set(0);
  }

  function handleClick(e: MouseEvent<HTMLAnchorElement>) {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const id = Date.now();
    setRipples((r) => [...r, { x: e.clientX - rect.left, y: e.clientY - rect.top, id }]);
    setTimeout(() => setRipples((r) => r.filter((rip) => rip.id !== id)), 600);
  }

  return (
    <motion.div
      style={reduced ? undefined : { x: springX, y: springY }}
      className="inline-block"
      data-cursor="pointer"
    >
      <Link
        ref={ref}
        href={href}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        onClick={handleClick}
        className={clsx(
          "btn-shine group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full border border-blue-400 font-medium text-blue-500 transition-all duration-200 hover:border-blue-500 hover:bg-blue-500 hover:text-white active:scale-[0.97]",
          sizes[size],
          className
        )}
      >
        <span className="relative z-10 flex items-center gap-2">
          {children}
          {icon}
        </span>
        {ripples.map((rip) => (
          <span
            key={rip.id}
            className="pointer-events-none absolute animate-ripple rounded-full bg-white/30"
            style={{ left: rip.x, top: rip.y, width: 8, height: 8, marginLeft: -4, marginTop: -4 }}
          />
        ))}
      </Link>
    </motion.div>
  );
}
