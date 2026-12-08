
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";

interface LogoProps {
  dark?: boolean;
  className?: string;
}

export function Logo({
  dark = false,
  className,
}: LogoProps) {
  return (
    <Link
      href="/"
      aria-label="Ayra Shelters Home"
      className={cn(
        "relative inline-flex shrink-0 items-center",
        className
      )}
    >
      <div
        className={cn(
          "relative h-12 w-26.25 lg:h-15 lg:w-31.25 overflow-hidden rounded-sm",
        )}
      >
        <Image
          src={siteConfig.logo}
          alt="Ayra Shelters - House, Plots and Villas"
          fill
          priority={!dark}
          sizes="130px"
          className="object-cover"
        />
      </div>
    </Link>
  );
}

export function LogoWhite({
  dark = false,
  className,
}: LogoProps) {
  return (
    <Link
      href="/"
      aria-label="Ayra Shelters Home"
      className={cn(
        "relative inline-flex shrink-0 items-center",
        className
      )}
    >
      <div
        className={cn(
          "relative h-12 w-26.25 lg:h-15 lg:w-31.25 overflow-hidden rounded-sm",
        )}
      >
        <Image
          src={siteConfig.logowhite}
          alt="Ayra Shelters - House, Plots and Villas"
          fill
          priority={!dark}
          sizes="130px"
          className="object-cover"
        />
      </div>
    </Link>
  );
}