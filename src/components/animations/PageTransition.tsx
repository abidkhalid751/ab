"use client";

import { motion } from "framer-motion";
import { DURATION, EASE, pageVariants } from "./config";
import { useReducedMotion } from "./useReducedMotion";

export function PageTransition({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();

  if (reduced) return <>{children}</>;

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="enter"
      exit="exit"
      transition={{ duration: DURATION.normal, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}
