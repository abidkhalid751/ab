"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { type ReactNode } from "react";
import clsx from "clsx";

type SecondaryButtonProps = {
  href: string;
  children: ReactNode;
  className?: string;
  icon?: ReactNode;
};

export function SecondaryButton({ href, children, className, icon }: SecondaryButtonProps) {
  return (
    <Link
      href={href}
      data-cursor="pointer"
      className={clsx(
        "group inline-flex items-center gap-1.5 text-[13px] font-medium text-gray-700 transition-colors duration-200 hover:text-gray-900",
        className
      )}
    >
      {children}
      {icon && (
        <motion.span
          className="inline-block"
          whileHover={{ x: 2 }}
          transition={{ type: "spring", stiffness: 400, damping: 20 }}
        >
          {icon}
        </motion.span>
      )}
      {!icon && (
        <span className="inline-block transition-transform duration-200 group-hover:translate-x-0.5">
          →
        </span>
      )}
    </Link>
  );
}
