"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

type NavLinkProps = {
  href: string;
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
};

export function NavLink({ href, children, onClick, className }: NavLinkProps) {
  const pathname = usePathname();
  const isHash = href.startsWith("/#");
  const isActive =
    href === "/"
      ? pathname === "/"
      : isHash
        ? pathname === "/" && typeof window !== "undefined" && window.location.hash === href.slice(1)
        : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      onClick={onClick}
      data-cursor="pointer"
      className={clsx(
        "text-[12px] font-medium transition-colors duration-200 sm:text-[14px]",
        isActive ? "text-gray-900" : "text-gray-700 hover:text-gray-900",
        className
      )}
    >
      {children}
    </Link>
  );
}
