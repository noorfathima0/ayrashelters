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
      <div aria-hidden="true" className={`${styles.imageReveal} absolute inset-0 -z-10`}>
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

      <Container className="flex flex-1 flex-col pt-28 pb-6 lg:pt-32 lg:pb-8">
        <div className="my-auto py-10 sm:py-14 lg:py-16">
          <p className={`${styles.details} text-eyebrow text-white/85`}>
            Real Estate &amp; Construction
          </p>

          <h1
            id="hero-heading"
            className="mt-5 font-heading text-[clamp(2.65rem,8.6vw,8.25rem)] font-medium leading-[0.96] tracking-[-0.065em]"
          >
            <span className={`${styles.headlineFirst} block`}>Building Beyond</span>{" "}
            <span className={`${styles.headlineLast} block lg:mt-2 lg:text-right`}>
            Boundaries<span className="text-brand-gold">.</span>
            </span>
          </h1>
        </div>

        <div
          className={`${styles.details} flex flex-col gap-5 border-t border-white/30 pt-5 md:flex-row md:items-end md:justify-between`}
        >
          <div>
            <p className="max-w-[36ch] text-sm leading-relaxed text-white/90">
              Thoughtful design and quality construction across residential,
              commercial and plotted developments.
            </p>
            <a
              href="#ayra-intro"
              className="mt-2 inline-flex min-h-11 items-center gap-2 text-xs font-medium text-white/85 hover:text-brand-gold focus-visible:outline-brand-gold"
            >
              <ArrowDown size={14} aria-hidden="true" />
              Discover Ayra
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href="#project-atlas"
              className="inline-flex min-h-11 items-center gap-3 rounded-button bg-white px-4 text-sm font-semibold text-primary transition-colors hover:bg-brand-gold focus-visible:outline-brand-gold"
            >
              Explore Projects
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a
              href="#lets-build-together"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-white underline decoration-white/50 underline-offset-4 hover:text-brand-gold focus-visible:outline-brand-gold"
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