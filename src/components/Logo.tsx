import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/content";

type LogoProps = {
  variant?: "header" | "footer" | "icon";
  className?: string;
};

export function Logo({ variant = "header", className = "" }: LogoProps) {
  if (variant === "icon") {
    return (
      <Image
        src="/images/favicon.png"
        alt=""
        width={22}
        height={22}
        className={`h-[22px] w-[22px] shrink-0 object-contain ${className}`}
        priority
      />
    );
  }

  const textSize = variant === "footer" ? "text-xl" : "text-lg";
  const textColor = variant === "footer" ? "text-gray-900" : "text-gray-900";

  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-2.5 ${className}`}
      aria-label={`${site.name} home`}
    >
      <Image
        src="/images/favicon.png"
        alt=""
        width={40}
        height={40}
        className="h-9 w-9 shrink-0 object-contain transition-transform duration-300 group-hover:scale-105"
        priority={variant === "header"}
      />
      <span
        className={`${textSize} font-semibold tracking-[0.12em] ${textColor} transition-colors group-hover:text-blue-500`}
      >
        {site.name.toUpperCase()}
      </span>
    </Link>
  );
}
