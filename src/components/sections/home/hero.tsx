import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";

import { Container } from "@/components/ui/container";
import styles from "./hero.module.css";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-svh flex-col overflow-hidden bg-primary text-white"
    >
      <div
        aria-hidden="true"
        className={`${styles.imageReveal} absolute inset-0 -z-10`}
      >
        <Image
          src="/images/hero/hero-main.webp"
          alt=""
          fill
          preload
          sizes="100vw"
          className="object-cover object-[56%_center] md:object-center"
        />
        <div className={`${styles.shade} absolute inset-0`} />
      </div>

      {/* ✅ Reduced top padding on laptops, min-h-0 so flex can shrink */}
      <Container className="flex min-h-0 flex-1 flex-col pt-24 pb-4 lg:pt-28 lg:pb-6">
        {/* ✅ my-auto + smaller vertical padding; min-h-0 prevents overflow */}
        <div className="my-auto min-h-0 py-6 sm:py-8 lg:py-10">
          <p className={`${styles.details} text-eyebrow text-brand-gold/85`}>
            Real Estate &amp; Construction
          </p>

          {/* ✅ Responsive clamp: smaller max, and vh-aware so it shrinks on short laptops */}
          <h1
            id="hero-heading"
            className="mt-4 font-heading text-[clamp(2.4rem,min(8vw,11vh),7rem)] font-medium leading-[0.96] tracking-[-0.055em]"
          >
            <span className={`${styles.headlineFirst} block`}>
              Building Beyond
            </span>{" "}
            <span
              className={`${styles.headlineLast} block lg:mt-1 lg:text-right`}
            >
              Boundaries<span className="text-brand-gold">.</span>
            </span>
          </h1>
        </div>

        <div
          className={`${styles.details} flex flex-col gap-4 border-t border-white/30 pt-4 md:flex-row md:items-end md:justify-between md:gap-6`}
        >
          <div>
            <p className="max-w-[36ch] text-sm leading-relaxed text-white/90">
              Thoughtful design and quality construction across residential,
              commercial and plotted developments.
            </p>
            <a
              href="#ayra-intro"
              className="mt-2 inline-flex min-h-10 items-center gap-2 text-xs font-medium text-white/85 hover:text-brand-gold focus-visible:outline-brand-gold"
            >
              <ArrowDown size={14} aria-hidden="true" />
              Discover Ayra
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <a
              href="#project-atlas"
              className="inline-flex min-h-10 items-center gap-3 rounded-button bg-white px-4 text-sm font-semibold text-primary transition-colors hover:bg-brand-gold focus-visible:outline-brand-gold"
            >
              Explore Projects
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a
              href="#lets-build-together"
              className="inline-flex min-h-10 items-center gap-2 text-sm font-medium text-white underline decoration-white/50 underline-offset-4 hover:text-brand-gold focus-visible:outline-brand-gold"
            >
              Let&apos;s Build
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}