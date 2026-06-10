"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { useIsMobile, useReducedMotion } from "./useReducedMotion";

export function CustomCursor() {
  const reduced = useReducedMotion();
  const mobile = useIsMobile();
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springX = useSpring(cursorX, { stiffness: 350, damping: 28, mass: 0.4 });
  const springY = useSpring(cursorY, { stiffness: 350, damping: 28, mass: 0.4 });
  const ringX = useSpring(cursorX, { stiffness: 120, damping: 18, mass: 0.6 });
  const ringY = useSpring(cursorY, { stiffness: 120, damping: 18, mass: 0.6 });

  useEffect(() => {
    if (reduced || mobile) return;

    document.documentElement.classList.add("custom-cursor-active");

    const move = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const over = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const interactive = target.closest("a, button, [data-cursor='pointer'], input, textarea, select, label");
      setHovering(!!interactive);
    };

    const leave = () => setVisible(false);
    const enter = () => setVisible(true);

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    document.documentElement.addEventListener("mouseleave", leave);
    document.documentElement.addEventListener("mouseenter", enter);

    return () => {
      document.documentElement.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      document.documentElement.removeEventListener("mouseleave", leave);
      document.documentElement.removeEventListener("mouseenter", enter);
    };
  }, [reduced, mobile, cursorX, cursorY, visible]);

  if (reduced || mobile) return null;

  return (
    <>
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[9999] mix-blend-normal"
        style={{ x: springX, y: springY, translateX: "-50%", translateY: "-50%" }}
        animate={{ opacity: visible ? 1 : 0, scale: hovering ? 0 : 1 }}
        transition={{ duration: 0.15 }}
      >
        <div className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_rgba(59,130,246,0.6)]" />
      </motion.div>
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[9998]"
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
        animate={{
          opacity: visible ? 1 : 0,
          width: hovering ? 48 : 32,
          height: hovering ? 48 : 32,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
      >
        <motion.div
          className="h-full w-full rounded-full border border-accent/40 bg-accent/5"
          animate={{ boxShadow: hovering ? "0 0 24px rgba(59,130,246,0.25)" : "0 0 0 transparent" }}
        />
      </motion.div>
    </>
  );
}
