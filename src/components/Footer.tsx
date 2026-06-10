"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { site, addressInline } from "@/lib/content";

function LinkedinSvg() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function XSvg() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function InstagramSvg() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}

const socials = [
  { icon: LinkedinSvg, label: "LinkedIn", href: "#" },
  { icon: XSvg, label: "X", href: "#" },
  { icon: InstagramSvg, label: "Instagram", href: "#" },
];

const columns = [
  {
    title: "Services",
    links: [
      { label: "Google Ads", href: "/services/google-ads" },
      { label: "Meta Ads", href: "/services/social-media" },
      { label: "SEO & AEO", href: "/services/seo" },
      { label: "AI Solutions", href: "/services" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "WhatsApp Chatbot", href: "/services/whatsapp-chatbot" },
      { label: "AI Calling Agent", href: "/services/ai-calling-agent" },
      { label: "Website Design", href: "/services/web-dev" },
      { label: "Graphics Design", href: "/services/graphics" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Process", href: "/#process" },
    ],
  },
];

function FooterCard() {
  return (
    <div className="mx-auto w-full max-w-6xl">
      <div className="overflow-hidden rounded-[48px] border border-slate-200 bg-[#E9EBEE] shadow-sm">
        <div className="m-2 rounded-[40px] bg-white shadow-sm">
          <div className="grid grid-cols-1 gap-12 p-8 md:grid-cols-2 md:p-10 lg:grid-cols-5 lg:p-12">
            {/* Brand column */}
            <div className="space-y-8 lg:col-span-2">
              <div className="flex items-center gap-2.5">
                <span className="text-[26px] font-bold tracking-tight text-[#0F172A]">
                  {site.name.toLowerCase()}
                </span>
              </div>
              <p className="max-w-[320px] text-[16px] font-normal leading-relaxed text-[#64748B]">
                Premium digital marketing & AI solutions designed to elevate your brand
                presence and accelerate growth.
              </p>
              <p className="max-w-[320px] text-[14px] leading-relaxed text-[#64748B]">
                {addressInline}
              </p>
              <div className="flex gap-3">
                {socials.map(({ icon: Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="group flex h-[44px] w-[44px] items-center justify-center rounded-xl border border-slate-100 bg-white text-slate-800 shadow-[0_1px_2px_rgba(0,0,0,0.05)] transition-all hover:bg-slate-50 active:scale-95"
                  >
                    <Icon />
                  </a>
                ))}
              </div>
            </div>

            {/* Link columns */}
            {columns.map((col) => (
              <div key={col.title} className="space-y-6">
                <h4 className="text-[14px] font-medium text-[#94A3B8]">{col.title}</h4>
                <ul className="space-y-4">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-[15px] font-medium text-[#1E293B] transition-colors hover:text-[#31A8FF]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom legal bar */}
        <div className="flex flex-col items-center justify-between gap-6 px-6 py-5 text-[15px] sm:px-12 md:flex-row md:px-16 lg:px-20">
          <p className="font-medium text-[#64748B]">
            © {new Date().getFullYear()} {site.name}. {site.company}. All rights reserved.
          </p>
          <div className="flex items-center gap-8 font-medium text-[#64748B]">
            <a href="#" className="transition-colors hover:text-[#1E293B]">
              Legal Center
            </a>
            <div className="h-4 w-[1px] bg-slate-300" />
            <a href="#" className="transition-colors hover:text-[#1E293B]">
              User Agreement
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

function GlassText() {
  return (
    <div className="relative flex w-full select-none items-center justify-center pt-0 overflow-hidden">
      <svg className="absolute h-0 w-0" aria-hidden="true" focusable="false">
        <defs>
          <filter id="glass-effect" x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow
              dx="0"
              dy="4"
              stdDeviation="6"
              floodColor="#000000"
              floodOpacity="0.25"
              result="outer-shadow"
            />
            <feComponentTransfer in="SourceAlpha" result="alpha">
              <feFuncA type="linear" slope="1" />
            </feComponentTransfer>
            <feOffset in="alpha" dx="0" dy="4" result="offset-white" />
            <feGaussianBlur in="offset-white" stdDeviation="4" result="blur-white" />
            <feComposite in="alpha" in2="blur-white" operator="out" result="inner-white-mask" />
            <feFlood floodColor="#ffffff" floodOpacity="0.25" result="white-fill" />
            <feComposite in="white-fill" in2="inner-white-mask" operator="in" result="inner-white-final" />
            <feGaussianBlur in="alpha" stdDeviation="6" result="blur-black" />
            <feComposite in="alpha" in2="blur-black" operator="out" result="inner-black-mask" />
            <feFlood floodColor="#000000" floodOpacity="0.25" result="black-fill" />
            <feComposite in="black-fill" in2="inner-black-mask" operator="in" result="inner-black-final" />
            <feMerge>
              <feMergeNode in="outer-shadow" />
              <feMergeNode in="SourceGraphic" />
              <feMergeNode in="inner-white-final" />
              <feMergeNode in="inner-black-final" />
            </feMerge>
          </filter>
        </defs>
      </svg>
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative"
      >
        <h1
          className="select-none text-center text-[min(22vw,360px)] font-bold leading-none tracking-normal text-white"
          style={{ filter: "url(#glass-effect)" }}
        >
          {site.name.toLowerCase()}
        </h1>
      </motion.div>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="flex w-full flex-col items-center gap-0 px-4 pb-4">
      <FooterCard />
      <GlassText />
    </footer>
  );
}
