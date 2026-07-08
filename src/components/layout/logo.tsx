import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";

interface LogoProps {
  href?: string;
  className?: string;
}

export function Logo({ href = "/", className }: LogoProps) {
  return (
    <Link
      href={href}
      aria-label="Premald Care"
      className={cn("inline-flex shrink-0 items-center", className)}
    >
      <Image
        src="/premald-care-logo.png"
        alt="Premald Care"
        width={160}
        height={64}
        className="h-12 w-auto object-contain sm:h-14 lg:h-16"
        priority
      />
    </Link>
  );
}
