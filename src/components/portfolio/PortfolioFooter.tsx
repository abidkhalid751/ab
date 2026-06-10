"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { site, addressInline } from "@/lib/content";

export function PortfolioFooter() {
  return (
    <>
      <section className="mx-auto max-w-[1200px] px-6 py-12">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <Link
            href="/contact"
            className="btn-primary-studio inline-flex items-center justify-center rounded-full bg-[#051A24] px-7 py-3 text-sm font-medium text-white transition hover:bg-[#0D212C] active:scale-[0.97]"
          >
            Start a chat
          </Link>

          <div className="flex items-start gap-12">
            <ArrowUpRight className="mt-1 h-5 w-5 text-[#051A24]" />
            <div className="flex gap-12">
              <ul className="space-y-3">
                <li><a href="#" className="text-base text-[#051A24] transition hover:opacity-70">Services</a></li>
                <li><a href="#projects" className="text-base text-[#051A24] transition hover:opacity-70">Work</a></li>
                <li><Link href="/about" className="text-base text-[#051A24] transition hover:opacity-70">About</Link></li>
              </ul>
              <ul className="space-y-3">
                <li><a href="https://x.com" target="_blank" rel="noopener noreferrer" className="text-base text-[#051A24] transition hover:opacity-70">x.com</a></li>
                <li><a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-base text-[#051A24] transition hover:opacity-70">LinkedIn</a></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-2 px-6 py-4 sm:flex-row sm:items-center">
        <span className="text-sm text-[#051A24]">{site.company}</span>
        <span className="text-sm text-[#051A24]">{addressInline}</span>
      </div>
    </>
  );
}
