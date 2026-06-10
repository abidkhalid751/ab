"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/Logo";
import { CLIENT_LOGIN_URL, PILL_BG } from "@/lib/constants";
import { navLinks } from "@/lib/content";

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <nav className="pointer-events-auto flex items-center justify-center gap-2 px-4 pt-4 sm:gap-3 sm:px-8 sm:pt-6">
        <Link
          href="/"
          onClick={closeMenu}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-opacity hover:opacity-80 sm:h-11 sm:w-11"
          style={{ backgroundColor: PILL_BG }}
          aria-label="Abhoster home"
        >
          <Logo variant="icon" />
        </Link>

        <div
          className="hidden items-center gap-4 rounded-xl px-4 py-2.5 sm:flex sm:gap-8 sm:px-8 sm:py-3"
          style={{ backgroundColor: PILL_BG }}
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              data-cursor="pointer"
              className="text-[12px] font-medium text-gray-700 transition-colors duration-200 hover:text-gray-900 sm:text-[14px]"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            data-cursor="pointer"
            className="text-[12px] font-medium text-blue-500 transition-colors duration-200 hover:text-blue-600 sm:text-[14px]"
          >
            Let&apos;s Talk
          </Link>
        </div>

        <a
          href={CLIENT_LOGIN_URL}
          data-cursor="pointer"
          className="hidden rounded-full px-3 py-2 text-[12px] font-medium text-white transition-opacity hover:opacity-90 sm:inline-flex sm:px-4 sm:py-2.5 sm:text-[13px]"
          style={{ backgroundColor: "#051A24" }}
        >
          Client Login
        </a>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full text-gray-700 sm:hidden"
          style={{ backgroundColor: PILL_BG }}
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="pointer-events-auto fixed inset-0 z-40 bg-black/30 backdrop-blur-sm sm:hidden"
              onClick={closeMenu}
            />
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className="pointer-events-auto relative z-50 mx-4 mt-2 rounded-xl p-4 sm:hidden"
              style={{ backgroundColor: PILL_BG }}
            >
              <ul className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={closeMenu}
                      className="block rounded-lg px-3 py-2.5 text-[14px] font-medium text-gray-700 transition-colors hover:text-gray-900"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
                <li className="pt-2">
                  <Link
                    href="/contact"
                    onClick={closeMenu}
                    className="block rounded-lg px-3 py-2.5 text-[14px] font-medium text-blue-500 hover:text-blue-600"
                  >
                    Let&apos;s Talk
                  </Link>
                </li>
                <li className="pt-1">
                  <a
                    href={CLIENT_LOGIN_URL}
                    onClick={closeMenu}
                    className="block rounded-full px-3 py-2.5 text-center text-[14px] font-medium text-white transition-opacity hover:opacity-90"
                    style={{ backgroundColor: "#051A24" }}
                  >
                    Client Login
                  </a>
                </li>
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
