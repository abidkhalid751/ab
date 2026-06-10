"use client";

import Link from "next/link";

export function BottomNav() {
  return (
    <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2">
      <div className="flex items-center gap-4 rounded-full bg-white px-8 py-2 shadow-[0_4px_30px_rgba(0,0,0,0.12),0_0_0_0.5px_rgba(0,0,0,0.05)]">
        <span className="font-serif-accent text-2xl font-semibold text-[#051A24]">A</span>
        <Link
          href="/contact"
          className="btn-primary-studio inline-flex items-center justify-center rounded-full bg-[#051A24] px-5 py-2 text-sm font-medium text-white transition hover:bg-[#0D212C] active:scale-[0.97]"
        >
          Start a chat
        </Link>
      </div>
    </div>
  );
}
