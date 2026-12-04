
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowDown,
  ArrowUpRight,
  MapPin,
} from "lucide-react";

import { Container } from "@/components/ui/container";

export function Hero() {
  const reduceMotion = useReducedMotion();

  const reveal = (delay: number) => ({
    initial: reduceMotion
      ? false
      : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: reduceMotion ? 0 : 0.65,
      delay: reduceMotion ? 0 : delay,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  });

  return (
    <section
      aria-labelledby="hero-heading"
      className="
        relative isolate flex
        min-h-svh
        flex-col overflow-hidden
        bg-primary text-white
      "
    >
      {/* Background */}
      <div className="absolute inset-0 -z-30">
        <Image
          src="/images/hero/hero-main.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="
            object-cover
            object-[65%_center]
            md:object-center
          "
        />
      </div>

      {/* Desktop gradient */}
      <div
        className="
          absolute inset-0 -z-20 hidden md:block
          bg-linear-to-r
          from-black/80 via-black/35 to-black/5
        "
      />

      {/* Mobile gradient */}
      <div
        className="
          absolute inset-0 -z-20 md:hidden
          bg-linear-to-b
          from-black/50 via-black/45 to-black/80
        "
      />

      {/* Bottom gradient */}
      <div
        className="
          absolute inset-0 -z-10
          bg-linear-to-t
          from-black/65 via-transparent to-transparent
        "
      />

      {/* Main content */}
      <div className="flex flex-1 items-center">
        <Container className="py-10 sm:py-14 lg:py-20">

          <div className="max-w-4xl">

            {/* Eyebrow */}
            <motion.div
              {...reveal(0.05)}
              className="mb-5 flex items-center gap-3 md:mb-7"
            >
              <span className="h-px w-6 bg-brand-gold md:w-10" />

              <p
                className="
                  text-[9px] font-semibold uppercase
                  tracking-[0.2em] text-white/90
                  sm:text-[11px]
                "
              >
                Real Estate & Construction
              </p>
            </motion.div>

            {/* Main heading */}
            <motion.h1
              id="hero-heading"
              {...reveal(0.15)}
              className="
                font-heading
                text-[clamp(2.5rem,6.2vw,5.75rem)]
                font-bold leading-[1.06]
                tracking-[-0.055em]
              "
            >
              Building Beyond
              <span className="block">
                Boundaries
                <span className="text-brand-gold">.</span>
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              {...reveal(0.25)}
              className="
                mt-5 max-w-115
                text-sm leading-relaxed text-white/85
                md:mt-6 md:text-base
              "
            >
              From vision to reality. Creating spaces through
              thoughtful design, quality construction and
              system-driven development.
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              {...reveal(0.35)}
              className="
                mt-7 flex flex-wrap items-center
                gap-x-6 gap-y-4 md:mt-9
              "
            >
              <Link
                href="/projects"
                className="
                  group inline-flex min-h-11 w-fit
                  items-center justify-center gap-3
                  rounded-button bg-white
                  px-4 py-3 text-xs font-semibold
                  text-primary transition-colors
                  hover:bg-brand-gold
                  sm:px-6 sm:py-3.5 sm:text-sm
                "
              >
                Explore Projects

                <ArrowUpRight
                  size={16}
                  aria-hidden="true"
                  className="
                    transition-transform
                    group-hover:-translate-y-0.5
                    group-hover:translate-x-0.5
                  "
                />
              </Link>

              <Link
                href="/contact"
                className="
                  group inline-flex min-h-11
                  items-center gap-2
                  text-xs font-medium text-white
                  transition-colors hover:text-brand-gold
                  sm:text-sm
                "
              >
                <span className="border-b border-white/50 pb-1">
                  Let&apos;s Build
                </span>

                <ArrowUpRight
                  size={15}
                  aria-hidden="true"
                />
              </Link>
            </motion.div>
          </div>
        </Container>
      </div>

      {/* Bottom information bar */}
      <Container className="shrink-0">
        <div
          className="
            flex flex-wrap items-center justify-between
            gap-x-3 gap-y-2
            border-t border-white/20
            py-4 md:py-5
          "
        >
          {/* Scroll indicator */}
          <a
            href="#ayra-intro"
            className="
              group flex min-h-9 items-center gap-2
              text-white/80 transition-colors
              hover:text-white
            "
          >
            <span
              className="
                flex size-8 items-center justify-center
                rounded-full border border-white/30
              "
            >
              <ArrowDown
                size={14}
                aria-hidden="true"
                className="
                  transition-transform
                  group-hover:translate-y-0.5
                "
              />
            </span>

            <span
              className="
                text-[9px] uppercase
                tracking-widest sm:text-[11px]
              "
            >
              Scroll to discover
            </span>
          </a>

          {/* Location */}
          <div className="flex items-center gap-2">
            <MapPin
              size={14}
              aria-hidden="true"
              className="text-brand-gold"
            />

            <span
              className="
                text-[10px] uppercase
                tracking-widest text-white/80
                sm:text-xs
              "
            >
              Mysore · Dubai
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}
