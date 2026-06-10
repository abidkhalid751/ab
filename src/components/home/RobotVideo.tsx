"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export function RobotVideo() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="relative flex items-center justify-center overflow-hidden py-12 md:py-20">
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-2xl px-6"
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          className="mx-auto w-full mix-blend-multiply"
          src="/images/robot.mp4"
        />
      </motion.div>
    </section>
  );
}
